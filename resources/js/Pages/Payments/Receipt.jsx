import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Download } from 'lucide-react';

export default function Receipt({ payment }) {
  const booking = payment.booking;

  return (
    <AppLayout>
      <Head title={`Receipt ${payment.transaction_id}`} />
      <div className="mx-auto max-w-2xl px-6 py-12">
        <div className="surface-card p-8">
          <div className="flex items-start justify-between border-b border-navy-900/10 dark:border-white/10 pb-6">
            <div>
              <p className="font-display text-xl font-semibold text-navy-900 dark:text-lavender-50">Smart Yacht Event Planner</p>
              <p className="mt-1 text-sm text-navy-900/50 dark:text-lavender-50/50">Payment Receipt</p>
            </div>
            <span className="status-pill bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">{payment.payment_status}</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <Row label="Transaction ID" value={payment.transaction_id} />
            <Row label="Date" value={new Date(payment.created_at).toLocaleString()} />
            <Row label="Payment method" value={payment.payment_method} />
            <Row label="Booking reference" value={booking?.reference} />
            <Row label="Yacht" value={booking?.yacht?.name} />
            <Row label="Marina" value={booking?.yacht?.marina?.name} />
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl2 bg-lavender-100 dark:bg-navy-950 px-5 py-4">
            <span className="text-sm text-navy-900/60 dark:text-lavender-50/60">Amount paid</span>
            <span className="text-2xl font-semibold text-navy-900 dark:text-lavender-50">${Number(payment.amount).toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <a href={route('payments.receipt.pdf', payment.id)} className="btn-primary">
            <Download size={15} className="mr-1.5" /> Download PDF
          </a>
          <Link href={route('bookings.index')} className="btn-secondary">Back to bookings</Link>
        </div>
      </div>
    </AppLayout>
  );
}

function Row({ label, value }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-navy-900/40 dark:text-lavender-50/40">{label}</p>
      <p className="mt-0.5 font-medium text-navy-900 dark:text-lavender-50">{value}</p>
    </div>
  );
}
