<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\Booking;
use App\Models\Invoice;
use App\Models\Payment;
use App\Notifications\PaymentReceived;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

/**
 * Payment Module.
 *
 * Payment records are fully persisted (Payment model + payments table) and the
 * whole booking → pay → receipt flow works end to end. There is currently no
 * *real* card processor wired up: `store()` runs a Simulation gateway that is
 * clearly marked below. To go live, swap the body of `store()` for a real
 * Stripe/PayPal Checkout Session call and let `webhook()` receive their async
 * confirmation instead of confirming synchronously.
 */
class PaymentController extends Controller
{
    /**
     * GET /payments — Payment history for the logged-in customer.
     */
    public function index()
    {
        return Inertia::render('Payments/History', [
            'payments' => auth()->user()
                ->payments()
                ->with('booking.yacht')
                ->latest()
                ->paginate(10),
        ]);
    }

    /**
     * GET /payments/{payment} — Receipt page.
     */
    public function show(Payment $payment)
    {
        abort_unless($payment->user_id === auth()->id(), 403);

        return Inertia::render('Payments/Receipt', [
            'payment' => $payment->load('booking.yacht.marina'),
        ]);
    }

    /**
     * GET /bookings/{booking}/pay — Payment page for an approved booking.
     */
    public function create(Booking $booking)
    {
        abort_unless($booking->user_id === auth()->id(), 403);
        abort_unless($booking->status === 'approved', 422, 'Only approved bookings can be paid for.');
        abort_if($booking->payment, 422, 'This booking has already been paid.');

        return Inertia::render('Bookings/Pay', ['booking' => $booking->load('yacht')]);
    }

    /**
     * POST /bookings/{booking}/pay
     *
     * SIMULATION GATEWAY (university project): generates a transaction ID,
     * saves the payment record, marks the booking as paid, and generates a
     * receipt/invoice — the same shape a real gateway's success callback
     * would produce, just without leaving the app.
     */
    public function store(Request $request, Booking $booking)
    {
        abort_unless($booking->user_id === auth()->id(), 403);
        abort_unless($booking->status === 'approved', 422, 'Only approved bookings can be paid for.');
        abort_if($booking->payment, 422, 'This booking has already been paid.');

        $request->validate([
            'payment_method' => ['required', 'in:card,bank_transfer,simulation'],
        ]);

        // --- Simulation gateway: pretend to call out, then "succeed". ---
        $payment = Payment::create([
            'booking_id' => $booking->id,
            'user_id' => auth()->id(),
            'amount' => $booking->total_price,
            'payment_method' => $request->input('payment_method', 'simulation'),
            'transaction_id' => 'TXN-' . strtoupper(uniqid()),
            'payment_status' => 'paid',
        ]);

        $booking->update(['is_paid' => true, 'paid_at' => now()]);

        Invoice::create([
            'booking_id' => $booking->id,
            'invoice_number' => 'INV-' . strtoupper(uniqid()),
            'subtotal' => $booking->total_price,
            'tax' => round($booking->total_price * 0.05, 2),
            'total' => round($booking->total_price * 1.05, 2),
        ]);

        ActivityLog::record('payment.paid', $payment);
        auth()->user()->notify(new PaymentReceived($payment));

        return redirect()->route('payments.success', $payment)->with('success', 'Payment received — receipt generated.');
    }

    /**
     * GET /payments/{payment}/success — Payment success page.
     */
    public function success(Payment $payment)
    {
        abort_unless($payment->user_id === auth()->id(), 403);

        return Inertia::render('Payments/Success', [
            'payment' => $payment->load('booking.yacht'),
        ]);
    }

    /**
     * GET /bookings/{booking}/pay/cancel — Payment failed/cancelled page.
     * Reached if the customer backs out of the (simulated) gateway.
     */
    public function cancel(Booking $booking)
    {
        abort_unless($booking->user_id === auth()->id(), 403);

        return Inertia::render('Payments/Failed', ['booking' => $booking->load('yacht')]);
    }

    /**
     * POST /payments/webhook — gateway webhook endpoint.
     *
     * A real Stripe/PayPal integration would verify the request signature
     * here and update the matching Payment by transaction_id. For the
     * simulation gateway, store()/success() already confirm synchronously,
     * so this endpoint simply logs the payload and is ready to be pointed
     * at a real gateway later.
     */
    public function webhook(Request $request)
    {
        Log::info('Payment webhook received', $request->all());

        $transactionId = $request->input('transaction_id');
        $status = $request->input('status', 'paid');

        if ($transactionId) {
            $payment = Payment::where('transaction_id', $transactionId)->first();

            if ($payment) {
                $payment->update(['payment_status' => $status]);

                if ($status === 'paid') {
                    $payment->booking->update(['is_paid' => true, 'paid_at' => now()]);
                }

                ActivityLog::record('payment.webhook.' . $status, $payment);
            }
        }

        return response()->json(['received' => true]);
    }

    /**
     * GET /payments/{payment}/receipt.pdf — downloadable PDF receipt.
     */
    public function receiptPdf(Payment $payment)
    {
        abort_unless($payment->user_id === auth()->id(), 403);

        $pdf = Pdf::loadView('reports.receipt-pdf', [
            'payment' => $payment->load('booking.yacht.marina', 'user'),
        ]);

        return $pdf->download("receipt-{$payment->transaction_id}.pdf");
    }
}
