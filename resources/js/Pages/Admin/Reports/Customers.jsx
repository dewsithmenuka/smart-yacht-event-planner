import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';
import { FileSpreadsheet, Search } from 'lucide-react';

export default function AdminReportsCustomers({ customers, filters }) {
  const { data, setData, get, processing } = useForm({ q: filters.q ?? '' });

  const runSearch = (e) => {
    e.preventDefault();
    get(route('admin.reports.customers'), { preserveState: true, replace: true });
  };

  return (
    <AppLayout>
      <Head title="Customer Report" />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <AdminNav active="reports" />
        <h1 className="mt-6 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Customer report</h1>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Booking count and total spend per customer.</p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <form onSubmit={runSearch} className="relative flex-1">
            <Search size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-900/30 dark:text-lavender-50/30" />
            <input
              value={data.q}
              onChange={(e) => setData('q', e.target.value)}
              placeholder="Search customers by name or email…"
              className="input-field pl-10"
            />
          </form>
          <button onClick={runSearch} disabled={processing} className="btn-secondary">Search</button>
          <a href={route('admin.reports.customers.csv')} className="btn-secondary">
            <FileSpreadsheet size={16} className="mr-2" /> Export CSV
          </a>
        </div>

        <div className="surface-card mt-6 overflow-hidden">
          {customers.data.length === 0 ? (
            <p className="p-8 text-center text-sm text-navy-900/50 dark:text-lavender-50/50">No customers match your search.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-900/10 dark:border-white/10 text-left text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Phone</th>
                  <th className="px-5 py-3">Bookings</th>
                  <th className="px-5 py-3">Total spent</th>
                  <th className="px-5 py-3">Joined</th>
                </tr>
              </thead>
              <tbody>
                {customers.data.map((c) => (
                  <tr key={c.id} className="border-b border-navy-900/5 dark:border-white/5">
                    <td className="px-5 py-3">
                      <p className="font-semibold text-navy-900 dark:text-lavender-50">{c.name}</p>
                      <p className="text-xs text-navy-900/50 dark:text-lavender-50/50">{c.email}</p>
                    </td>
                    <td className="px-5 py-3 text-navy-900/70 dark:text-lavender-50/70">{c.phone ?? '—'}</td>
                    <td className="px-5 py-3 text-navy-900/70 dark:text-lavender-50/70">{c.bookings_count}</td>
                    <td className="px-5 py-3 font-semibold text-navy-900 dark:text-lavender-50">${Number(c.total_spent ?? 0).toLocaleString()}</td>
                    <td className="px-5 py-3 text-navy-900/50 dark:text-lavender-50/50">{c.created_at ? String(c.created_at).slice(0, 10) : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {customers.links?.length > 3 && (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {customers.links.map((link, i) => (
              <Link
                key={i}
                href={link.url ?? '#'}
                preserveScroll
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  link.active ? 'bg-indigo-600 text-white' : 'bg-white text-navy-900/60 hover:bg-lavender-50 dark:bg-navy-800 dark:text-lavender-50/60 dark:hover:bg-navy-700'
                } ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
