import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatusBadge from '@/Components/StatusBadge';

export default function PaymentHistory({ payments }) {
  return (
    <AppLayout>
      <Head title="Payment History" />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">Payment history</h1>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Every payment you've made across all your bookings.</p>

        <div className="mt-8 space-y-3">
          {payments.data.length === 0 && (
            <div className="surface-card p-10 text-center text-navy-900/50 dark:text-lavender-50/50">No payments yet.</div>
          )}
          {payments.data.map((p) => (
            <div key={p.id} className="surface-card flex items-center justify-between p-5">
              <div>
                <p className="font-semibold text-navy-900 dark:text-lavender-50">{p.booking?.yacht?.name}</p>
                <p className="mt-1 text-xs text-navy-900/40 dark:text-lavender-50/40">
                  {p.transaction_id} · {new Date(p.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge status={p.payment_status} />
                <span className="text-lg font-semibold text-navy-900 dark:text-lavender-50">${Number(p.amount).toLocaleString()}</span>
                <Link href={route('payments.receipt', p.id)} className="btn-secondary !px-4 !py-2 text-sm">Receipt</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
