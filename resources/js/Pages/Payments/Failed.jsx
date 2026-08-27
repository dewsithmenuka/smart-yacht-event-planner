import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { XCircle } from 'lucide-react';

export default function Failed({ booking }) {
  return (
    <AppLayout>
      <Head title="Payment cancelled" />
      <div className="mx-auto max-w-lg px-6 py-16 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-rose-100 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400">
          <XCircle size={30} />
        </div>
        <h1 className="mt-5 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Payment not completed</h1>
        <p className="mt-2 text-sm text-navy-900/60 dark:text-lavender-50/60">
          Your payment for booking {booking.reference} was cancelled or didn't go through. No charge was made.
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <Link href={route('payments.create', booking.id)} className="btn-primary">Try again</Link>
          <Link href={route('bookings.index')} className="btn-secondary">My bookings</Link>
        </div>
      </div>
    </AppLayout>
  );
}
