import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Calendar, MapPin } from 'lucide-react';
import { yachtPhoto } from '@/lib/stockPhotos';

export default function EventsIndex({ events }) {
  return (
    <AppLayout>
      <Head title="Events" />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">Upcoming events</h1>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Curated yacht events across our marinas.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.data.length === 0 && (
            <p className="text-sm text-navy-900/50 dark:text-lavender-50/50">No upcoming events right now — check back soon.</p>
          )}
          {events.data.map((e) => (
            <Link key={e.id} href={route('events.show', e.id)} className="surface-card overflow-hidden">
              <img
                src={e.yacht?.cover_image?.path ? `/storage/${e.yacht.cover_image.path}` : yachtPhoto(e.id ?? e.title, 500).src}
                alt={e.title}
                onError={(ev) => {
                  const fallback = yachtPhoto(e.id ?? e.title, 500).src;
                  if (ev.currentTarget.src !== fallback) ev.currentTarget.src = fallback;
                }}
                className="h-40 w-full object-cover"
              />
              <div className="p-5">
                <p className="font-display font-semibold text-navy-900 dark:text-lavender-50">{e.title}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-navy-900/60 dark:text-lavender-50/60"><Calendar size={14} /> {e.event_date}</p>
                {e.marina && <p className="mt-1 flex items-center gap-1.5 text-sm text-navy-900/60 dark:text-lavender-50/60"><MapPin size={14} /> {e.marina.name}</p>}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
