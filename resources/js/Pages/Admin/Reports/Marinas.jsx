import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';
import { FileSpreadsheet } from 'lucide-react';

export default function AdminReportsMarinas({ marinas }) {
  return (
    <AppLayout>
      <Head title="Marina Report" />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <AdminNav active="reports" />

        <div className="mt-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Marina report</h1>
            <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Yachts, bookings, and revenue generated per marina.</p>
          </div>
          <a href={route('admin.reports.marinas.csv')} className="btn-secondary">
            <FileSpreadsheet size={16} className="mr-2" /> Export CSV
          </a>
        </div>

        <div className="surface-card mt-6 overflow-hidden">
          {marinas.length === 0 ? (
            <p className="p-8 text-center text-sm text-navy-900/50 dark:text-lavender-50/50">No marinas found.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/10 dark:border-white/10 text-left text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
                  <th className="px-5 py-3">Marina</th>
                  <th className="px-5 py-3">City</th>
                  <th className="px-5 py-3">Yachts</th>
                  <th className="px-5 py-3">Bookings</th>
                  <th className="px-5 py-3">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {marinas.map((m) => (
                  <tr key={m.id} className="border-b border-navy-900/5 dark:border-white/5">
                    <td className="px-5 py-3 font-semibold text-navy-900 dark:text-lavender-50">{m.name}</td>
                    <td className="px-5 py-3 text-navy-900/70 dark:text-lavender-50/70">{m.city}</td>
                    <td className="px-5 py-3 text-navy-900/70 dark:text-lavender-50/70">{m.yachts_count}</td>
                    <td className="px-5 py-3 text-navy-900/70 dark:text-lavender-50/70">{m.bookings_count}</td>
                    <td className="px-5 py-3 font-semibold text-navy-900 dark:text-lavender-50">${Number(m.revenue).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
