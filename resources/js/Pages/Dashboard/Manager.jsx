import { Head, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Check, X } from 'lucide-react';

export default function ManagerDashboard({ pendingApprovals, managedYachts }) {
  const act = (booking, action) => {
    router.patch(route(`manager.bookings.${action}`, booking.id), {}, { preserveScroll: true });
  };

  return (
    <AppLayout>
      <Head title="Fleet Manager Dashboard" />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">Fleet Manager Dashboard</h1>

        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Pending approvals</h2>
          <div className="mt-3 overflow-hidden rounded-xl2 bg-white dark:bg-navy-800 shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-lavender-100 dark:bg-navy-950 text-xs uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
                <tr>
                  <th className="px-5 py-3">Reference</th>
                  <th className="px-5 py-3">Yacht</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Dates</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-900/5">
                {pendingApprovals.map((b) => (
                  <tr key={b.id}>
                    <td className="px-5 py-3 font-medium text-navy-900 dark:text-lavender-50">{b.reference}</td>
                    <td className="px-5 py-3">{b.yacht?.name}</td>
                    <td className="px-5 py-3">{b.user?.name}</td>
                    <td className="px-5 py-3 text-navy-900/60 dark:text-lavender-50/60">{b.start_date} → {b.end_date}</td>
                    <td className="px-5 py-3"><StatusBadge status={b.status} /></td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => act(b, 'approve')} className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20"><Check size={14} /></button>
                        <button onClick={() => act(b, 'reject')} className="grid h-8 w-8 place-items-center rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20"><X size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {pendingApprovals.length === 0 && (
                  <tr><td colSpan={6} className="px-5 py-8 text-center text-navy-900/40 dark:text-lavender-50/40">No pending approvals 🎉</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Your fleet</h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {managedYachts.map((y) => (
              <div key={y.id} className="surface-card p-5">
                <p className="font-semibold text-navy-900 dark:text-lavender-50">{y.name}</p>
                <p className="mt-1 text-sm text-navy-900/50 dark:text-lavender-50/50">{y.bookings_count} bookings</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
