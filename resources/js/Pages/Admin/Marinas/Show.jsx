import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';

export default function AdminMarinaShow({ marina }) {
  return (
    <AppLayout>
      <Head title={marina.name} />
      <div className="mx-auto max-w-3xl px-6 py-12">
        <AdminNav active="marinas" />

        <h1 className="mt-6 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">{marina.name}</h1>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">{marina.city} · {marina.latitude}, {marina.longitude}</p>

        <div className="surface-card mt-6 p-7">
          <h2 className="font-display font-semibold text-navy-900 dark:text-lavender-50">Yachts at this marina ({marina.yachts_count})</h2>
          <div className="mt-3 space-y-2">
            {marina.yachts.map((y) => (
              <div key={y.id} className="flex items-center justify-between border-b border-navy-900/5 dark:border-white/5 py-2 text-sm last:border-0">
                <span>{y.name}</span>
                <span className="text-navy-900/50 dark:text-lavender-50/50">{y.status}</span>
              </div>
            ))}
            {marina.yachts.length === 0 && <p className="text-sm text-navy-900/40 dark:text-lavender-50/40">No yachts assigned yet.</p>}
          </div>
        </div>

        <Link href={route('admin.marinas.index')} className="mt-6 inline-block text-sm font-semibold text-navy-900/50 dark:text-lavender-50/50 hover:text-navy-900">
          ← Back to marinas
        </Link>
      </div>
    </AppLayout>
  );
}
