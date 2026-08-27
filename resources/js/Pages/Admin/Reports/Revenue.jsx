import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';
import { FileSpreadsheet } from 'lucide-react';

export default function AdminReportsRevenue({ byMonth, totals, filters }) {
  const { data, setData, get, processing } = useForm({ from: filters.from ?? '', to: filters.to ?? '' });

  const applyRange = (e) => {
    e.preventDefault();
    get(route('admin.reports.revenue'), { preserveState: true });
  };

  const highestMonth = byMonth.reduce((max, row) => (Number(row.total) > Number(max?.total ?? 0) ? row : max), null);

  return (
    <AppLayout>
      <Head title="Revenue Report" />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <AdminNav active="reports" />
        <h1 className="mt-6 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Revenue report</h1>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Paid amounts grouped by month for the selected range.</p>

        <form onSubmit={applyRange} className="mt-4 flex flex-wrap items-end gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">From</label>
            <input type="date" className="input-field" value={data.from} onChange={(e) => setData('from', e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">To</label>
            <input type="date" className="input-field" value={data.to} onChange={(e) => setData('to', e.target.value)} />
          </div>
          <button disabled={processing} className="btn-secondary">Apply range</button>
          <a href={route('admin.reports.revenue.csv')} className="btn-secondary ml-auto">
            <FileSpreadsheet size={16} className="mr-2" /> Export CSV
          </a>
        </form>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="surface-card p-5">
            <p className="text-2xl font-semibold text-navy-900 dark:text-lavender-50">${Number(totals.revenue).toLocaleString()}</p>
            <p className="text-xs text-navy-900/50 dark:text-lavender-50/50">Total revenue</p>
          </div>
          <div className="surface-card p-5">
            <p className="text-2xl font-semibold text-navy-900 dark:text-lavender-50">{totals.payments}</p>
            <p className="text-xs text-navy-900/50 dark:text-lavender-50/50">Paid transactions</p>
          </div>
          <div className="surface-card p-5">
            <p className="text-2xl font-semibold text-navy-900 dark:text-lavender-50">${Number(totals.averageOrderValue).toLocaleString()}</p>
            <p className="text-xs text-navy-900/50 dark:text-lavender-50/50">Average order value</p>
          </div>
        </div>

        <div className="surface-card mt-6 p-6">
          <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Revenue by month</h2>

          {byMonth.length === 0 ? (
            <p className="mt-4 text-center text-sm text-navy-900/50 dark:text-lavender-50/50">No paid transactions in this range.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-navy-900/10 dark:border-white/10 text-left text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
                    <th className="py-2 pr-4">Month</th>
                    <th className="py-2 pr-4">Payments</th>
                    <th className="py-2 pr-4">Revenue</th>
                    <th className="py-2">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {byMonth.map((row) => (
                    <tr key={row.month} className="border-b border-navy-900/5 dark:border-white/5">
                      <td className="py-3 pr-4 font-medium text-navy-900 dark:text-lavender-50">{row.month}</td>
                      <td className="py-3 pr-4 text-navy-900/70 dark:text-lavender-50/70">{row.payments_count}</td>
                      <td className="py-3 pr-4 font-semibold text-navy-900 dark:text-lavender-50">${Number(row.total).toLocaleString()}</td>
                      <td className="py-3">
                        <div className="h-2 w-32 overflow-hidden rounded-full bg-lavender-100 dark:bg-navy-950">
                          <div
                            className="h-full rounded-full bg-indigo-600"
                            style={{
                              width: `${highestMonth ? Math.max(4, (Number(row.total) / Number(highestMonth.total)) * 100) : 0}%`,
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
