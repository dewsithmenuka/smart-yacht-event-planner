import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { MapPin, Search, SlidersHorizontal } from 'lucide-react';
import AppLayout from '@/Layouts/AppLayout';
import YachtCard from '@/Components/YachtCard';

export default function Index({ yachts, marinas, filters }) {
  const [showFilters, setShowFilters] = useState(false);
  const { data, setData, get, processing } = useForm({
    q: filters.q ?? '',
    marina_id: filters.marina_id ?? '',
    min_capacity: filters.min_capacity ?? '',
    max_price: filters.max_price ?? '',
    sort: filters.sort ?? 'rating',
  });

  const submit = (e) => {
    e.preventDefault();
    get(route('yachts.index'), { preserveState: true, replace: true });
  };

  return (
    <AppLayout>
      <Head title="Browse Yachts" />

      {/* Search hero — echoes the "Search screens" mockup: a search bar with a filter toggle */}
      <div className="bg-navy-900 pb-16 pt-14 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Find your yacht</p>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Search yachts &amp; marinas
          </h1>

          <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-900/40 dark:text-lavender-50/40" />
              <input
                value={data.q}
                onChange={(e) => setData('q', e.target.value)}
                placeholder="Monaco, Monte Carlo, Moron…"
                className="w-full rounded-full border-0 bg-white dark:bg-navy-800 py-3.5 pl-11 pr-4 text-sm text-navy-900 dark:text-lavender-50 placeholder:text-navy-900/40 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((s) => !s)}
              className="flex items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <button type="submit" disabled={processing} className="btn-primary !py-3.5">
              Search
            </button>
          </form>

          {showFilters && (
            <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-white/10 p-4 sm:grid-cols-3">
              <select
                value={data.marina_id}
                onChange={(e) => setData('marina_id', e.target.value)}
                className="rounded-xl border-0 bg-white/90 px-3 py-2.5 text-sm text-navy-900 dark:text-lavender-50"
              >
                <option value="">Any marina</option>
                {marinas.map((m) => (
                  <option key={m.id} value={m.id}>{m.name} — {m.city}</option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                value={data.min_capacity}
                onChange={(e) => setData('min_capacity', e.target.value)}
                placeholder="Min guests"
                className="rounded-xl border-0 bg-white/90 px-3 py-2.5 text-sm text-navy-900 dark:text-lavender-50 placeholder:text-navy-900/40"
              />
              <select
                value={data.sort}
                onChange={(e) => setData('sort', e.target.value)}
                className="rounded-xl border-0 bg-white/90 px-3 py-2.5 text-sm text-navy-900 dark:text-lavender-50"
              >
                <option value="rating">Top rated</option>
                <option value="price_low">Price: low to high</option>
                <option value="price_high">Price: high to low</option>
              </select>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        {yachts.data.length === 0 ? (
          <div className="surface-card flex flex-col items-center gap-3 px-6 py-16 text-center">
            <MapPin className="text-navy-900/30 dark:text-lavender-50/30" size={32} />
            <p className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Sorry, we couldn't find such location…</p>
            <p className="max-w-sm text-sm text-navy-900/60 dark:text-lavender-50/60">Try a different marina, or widen your guest or price filters.</p>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-navy-900/50 dark:text-lavender-50/50">{yachts.total} yachts available</p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {yachts.data.map((yacht) => (
                <YachtCard key={yacht.id} yacht={yacht} />
              ))}
            </div>

            {yachts.links.length > 3 && (
              <div className="mt-10 flex flex-wrap justify-center gap-2">
                {yachts.links.map((link, i) => (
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
          </>
        )}
      </div>
    </AppLayout>
  );
}
