import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Plus } from 'lucide-react';

export default function SupportIndex({ tickets }) {
  return (
    <AppLayout>
      <Head title="Support" />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">Support tickets</h1>
          <Link href={route('support.create')} className="btn-primary !px-5 !py-2.5">
            <Plus size={15} className="mr-1.5" /> New ticket
          </Link>
        </div>

        <div className="mt-6 space-y-3">
          {tickets.data.length === 0 && (
            <div className="surface-card p-10 text-center text-navy-900/50 dark:text-lavender-50/50">No tickets yet.</div>
          )}
          {tickets.data.map((t) => (
            <Link key={t.id} href={route('support.show', t.id)} className="surface-card flex items-center justify-between p-5 transition hover:shadow-lg">
              <div>
                <p className="font-semibold text-navy-900 dark:text-lavender-50">{t.subject}</p>
                <p className="mt-1 text-sm text-navy-900/50 dark:text-lavender-50/50">{t.reference} · {t.user?.name}</p>
              </div>
              <StatusBadge status={t.status} />
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
