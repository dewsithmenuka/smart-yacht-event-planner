import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';
import StatusBadge from '@/Components/StatusBadge';
import { Plus } from 'lucide-react';

export default function AdminYachtsIndex({ yachts }) {
  const archive = (yacht) => {
    if (confirm(`Archive ${yacht.name}?`)) {
      router.patch(route('admin.yachts.archive', yacht.id), {}, { preserveScroll: true });
    }
  };

  return (
    <AppLayout>
      <Head title="Manage Yachts" />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <AdminNav active="yachts" />

        <div className="mt-6 flex items-center justify-between">
          <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Yachts</h1>
          <Link href={route('admin.yachts.create')} className="btn-primary !px-5 !py-2.5">
            <Plus size={15} className="mr-1.5" /> Add yacht
          </Link>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl2 bg-white dark:bg-navy-800 shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-lavender-100 dark:bg-navy-950 text-xs uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Marina</th>
                <th className="px-5 py-3">Daily price</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-900/5">
              {yachts.data.map((y) => (
                <tr key={y.id}>
                  <td className="px-5 py-3 font-medium text-navy-900 dark:text-lavender-50">{y.name}</td>
                  <td className="px-5 py-3 text-navy-900/60 dark:text-lavender-50/60">{y.marina?.name}</td>
                  <td className="px-5 py-3">${Number(y.daily_price).toLocaleString()}</td>
                  <td className="px-5 py-3"><StatusBadge status={y.status} /></td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={route('admin.yachts.edit', y.id)} className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Edit</Link>
                      {y.status !== 'archived' && (
                        <button onClick={() => archive(y)} className="text-sm font-semibold text-rose-500">Archive</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
