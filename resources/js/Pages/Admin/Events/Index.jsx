import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';
import { Plus, Trash2 } from 'lucide-react';

export default function AdminEventsIndex({ events }) {
  const destroy = (event) => {
    if (confirm(`Delete "${event.title}"?`)) router.delete(route('admin.events.destroy', event.id));
  };

  return (
    <AppLayout>
      <Head title="Manage Events" />
      <div className="mx-auto max-w-5xl px-6 py-12">
        <AdminNav active="events" />

        <div className="mt-6 flex items-center justify-between">
          <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Events</h1>
          <Link href={route('admin.events.create')} className="btn-primary !px-5 !py-2.5">
            <Plus size={15} className="mr-1.5" /> Create event
          </Link>
        </div>

        <div className="mt-6 space-y-3">
          {events.data.length === 0 && (
            <div className="surface-card p-8 text-center text-navy-900/50 dark:text-lavender-50/50">No events yet.</div>
          )}
          {events.data.map((e) => (
            <div key={e.id} className="surface-card flex items-center justify-between p-5">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-display font-semibold text-navy-900 dark:text-lavender-50">{e.title}</p>
                  <span className="status-pill bg-lavender-100 dark:bg-navy-950 text-navy-900/60 dark:text-lavender-50/60">{e.status}</span>
                </div>
                <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">
                  {e.event_date} · {e.yacht?.name ?? 'No yacht assigned'} · {e.marina?.name ?? 'No marina assigned'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link href={route('admin.events.edit', e.id)} className="btn-secondary !px-4 !py-2 text-sm">Edit</Link>
                <button onClick={() => destroy(e)} className="text-navy-900/30 dark:text-lavender-50/30 hover:text-rose-500"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
