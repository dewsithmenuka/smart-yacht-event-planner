import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';
import { FileDown, FileSpreadsheet } from 'lucide-react';

export default function AdminReportsIndex({ summary, filters }) {
  const { data, setData, get } = useForm({ from: filters.from ?? '', to: filters.to ?? '' });

  const applyRange = (e) => {
    e.preventDefault();
    get(route('admin.reports.index'), { preserveState: true });
  };

  return (
    <AppLayout>
      <Head title="Reports" />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <AdminNav active="reports" />
        <h1 className="mt-6 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Reports</h1>

        <form onSubmit={applyRange} className="mt-4 flex flex-wrap items-end gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">From</label>
            <input type="date" className="input-field" value={data.from} onChange={(e) => setData('from', e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">To</label>
            <input type="date" className="input-field" value={data.to} onChange={(e) => setData('to', e.target.value)} />
          </div>
          <button className="btn-secondary">Apply range</button>
        </form>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="surface-card p-5">
            <p className="text-2xl font-semibold text-navy-900 dark:text-lavender-50">{summary.bookings}</p>
            <p className="text-xs text-navy-900/50 dark:text-lavender-50/50">Bookings in range</p>
          </div>
          <div className="surface-card p-5">
            <p className="text-2xl font-semibold text-navy-900 dark:text-lavender-50">${Number(summary.revenue).toLocaleString()}</p>
            <p className="text-xs text-navy-900/50 dark:text-lavender-50/50">Revenue in range</p>
          </div>
          <div className="surface-card p-5">
            <p className="text-2xl font-semibold text-navy-900 dark:text-lavender-50">{summary.topYachts.length}</p>
            <p className="text-xs text-navy-900/50 dark:text-lavender-50/50">Yachts with bookings</p>
          </div>
        </div>

        <div className="surface-card mt-6 p-6">
          <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Top yachts</h2>
          <div className="mt-3 space-y-2">
            {summary.topYachts.map((row) => (
              <div key={row.yacht_id} className="flex items-center justify-between text-sm">
                <span className="text-navy-900/80 dark:text-lavender-50/80">{row.yacht?.name}</span>
                <span className="font-semibold text-navy-900 dark:text-lavender-50">{row.bookings_count} bookings</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <a href={route('admin.reports.bookings.pdf')} className="btn-secondary">
            <FileDown size={16} className="mr-2" /> Export PDF
          </a>
          <a href={route('admin.reports.bookings.csv')} className="btn-secondary">
            <FileSpreadsheet size={16} className="mr-2" /> Export CSV (Excel-ready)
          </a>
        </div>
      </div>
    </AppLayout>
  );
}
