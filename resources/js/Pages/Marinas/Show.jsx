import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import YachtCard from '@/Components/YachtCard';
import WeatherWidget from '@/Components/WeatherWidget';
import { ArrowLeft, MapPin, Ship } from 'lucide-react';
import { marinaPhoto } from '@/lib/stockPhotos';

export default function MarinasShow({ marina }) {
  const hero = marinaPhoto(marina.id ?? marina.name, 1600);

  return (
    <AppLayout>
      <Head title={marina.name} />

      <div className="relative overflow-hidden bg-navy-900 pb-16 pt-14 text-white">
        <img src={hero.src} alt={hero.alt} className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/70 to-navy-900/40" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Link href={route('marinas.index')} className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white">
            <ArrowLeft size={15} /> Back to marinas
          </Link>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold sm:text-4xl">{marina.name}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-white/70">
                <MapPin size={15} /> {marina.city}
              </p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
              <Ship size={15} /> {marina.yachts_count} yacht{marina.yachts_count === 1 ? '' : 's'}
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="max-w-md">
          <WeatherWidget marinaId={marina.id} />
        </div>

        <h2 className="mt-10 font-display text-xl font-semibold text-navy-900 dark:text-lavender-50">Yachts at this marina</h2>

        {marina.yachts.length === 0 ? (
          <div className="surface-card mt-4 p-10 text-center text-navy-900/50 dark:text-lavender-50/50">
            No active yachts are berthed here right now.
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {marina.yachts.map((yacht) => (
              <YachtCard key={yacht.id} yacht={yacht} />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
