import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

export default function EventShow({ event }) {
  return (
    <AppLayout>
      <Head title={event.title} />
      <div className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">{event.title}</h1>
        {event.description && <p className="mt-2 text-navy-900/70 dark:text-lavender-50/70">{event.description}</p>}

        <div className="surface-card mt-6 grid grid-cols-2 gap-6 p-7 sm:grid-cols-4">
          <Detail icon={Calendar} label="Date" value={event.event_date} />
          <Detail icon={Clock} label="Time" value={event.start_time ? `${event.start_time} – ${event.end_time ?? ''}` : 'TBA'} />
          <Detail icon={MapPin} label="Marina" value={event.marina?.name ?? 'TBA'} />
          <Detail icon={Users} label="Capacity" value={event.capacity ?? '—'} />
        </div>

        {event.yacht && (
          <div className="surface-card mt-4 p-7">
            <p className="text-sm text-navy-900/60 dark:text-lavender-50/60">Featured yacht</p>
            <Link href={route('yachts.show', event.yacht.slug)} className="mt-1 block font-display text-lg font-semibold text-indigo-600 dark:text-indigo-300">
              {event.yacht.name} →
            </Link>
          </div>
        )}

        <Link href={route('events.index')} className="mt-6 inline-block text-sm font-semibold text-navy-900/50 dark:text-lavender-50/50 hover:text-navy-900">
          ← All events
        </Link>
      </div>
    </AppLayout>
  );
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy-900/40 dark:text-lavender-50/40">
        <Icon size={13} /> {label}
      </p>
      <p className="mt-1 font-medium text-navy-900 dark:text-lavender-50">{value}</p>
    </div>
  );
}
