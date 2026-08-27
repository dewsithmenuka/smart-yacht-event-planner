import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { CheckCircle2 } from 'lucide-react';

export default function Success({ payment }) {
  return (
    <AppLayout>
      <Head title="Payment successful" />
      <div className="mx-auto max-w-lg px-6 py-16 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 size={30} />
        </div>
        <h1 className="mt-5 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Payment successful</h1>
        <p className="mt-2 text-sm text-navy-900/60 dark:text-lavender-50/60">
          We've received ${Number(payment.amount).toLocaleString()} for booking {payment.booking?.reference}.
        </p>

        <div className="surface-card mt-6 space-y-2 p-6 text-left text-sm">
          <Row label="Transaction ID" value={payment.transaction_id} />
          <Row label="Method" value={payment.payment_method} />
          <Row label="Status" value={payment.payment_status} />
          <Row label="Yacht" value={payment.booking?.yacht?.name} />
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <Link href={route('payments.receipt', payment.id)} className="btn-primary">View receipt</Link>
          <Link href={route('bookings.index')} className="btn-secondary">My bookings</Link>
        </div>
      </div>
    </AppLayout>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-navy-900/5 dark:border-white/5 pb-2 last:border-0">
      <span className="text-navy-900/50 dark:text-lavender-50/50">{label}</span>
      <span className="font-medium text-navy-900 dark:text-lavender-50">{value}</span>
    </div>
  );
}
