import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Anchor, MapPin, Search, Ship } from 'lucide-react';
import { marinaPhoto } from '@/lib/stockPhotos';

export default function MarinasIndex({ marinas, filters }) {
  const { data, setData, get, processing } = useForm({
    q: filters.q ?? '',
    sort: filters.sort ?? 'name',
  });

  const submit = (e) => {
    e.preventDefault();
    get(route('marinas.index'), { preserveState: true, replace: true });
  };

  return (
    <AppLayout>
      <Head title="Marina Search" />

      <div className="bg-navy-900 pb-16 pt-14 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Marina Search</p>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Find a marina</h1>

          <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-900/40 dark:text-lavender-50/40" />
              <input
                value={data.q}
                onChange={(e) => setData('q', e.target.value)}
                placeholder="Search by marina name or city…"
                className="w-full rounded-full border-0 bg-white dark:bg-navy-800 py-3.5 pl-11 pr-4 text-sm text-navy-900 dark:text-lavender-50 placeholder:text-navy-900/40 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
            <select
              value={data.sort}
              onChange={(e) => setData('sort', e.target.value)}
              className="rounded-full border-0 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white focus:outline-none"
            >
              <option value="name" className="text-navy-900 dark:text-lavender-50">Sort: Name</option>
              <option value="city" className="text-navy-900 dark:text-lavender-50">Sort: City</option>
              <option value="yachts" className="text-navy-900 dark:text-lavender-50">Sort: Most yachts</option>
            </select>
            <button type="submit" disabled={processing} className="btn-primary !py-3.5">
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        {marinas.length === 0 ? (
          <div className="surface-card flex flex-col items-center gap-3 px-6 py-16 text-center">
            <MapPin className="text-navy-900/30 dark:text-lavender-50/30" size={32} />
            <p className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">No marinas match your search.</p>
            <p className="max-w-sm text-sm text-navy-900/60 dark:text-lavender-50/60">Try a different name or city.</p>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-navy-900/50 dark:text-lavender-50/50">{marinas.length} marinas</p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {marinas.map((marina) => (
                <Link
                  key={marina.id}
                  href={route('marinas.show', marina.id)}
                  className="surface-card group flex flex-col justify-between overflow-hidden transition hover:-translate-y-0.5"
                >
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={marinaPhoto(marina.id ?? marina.name, 600).src}
                      alt={marinaPhoto(marina.id ?? marina.name, 600).alt}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy-900 backdrop-blur">
                      <Anchor size={16} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">{marina.name}</h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-navy-900/60 dark:text-lavender-50/60">
                        <MapPin size={14} /> {marina.city}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1.5 text-navy-900/60 dark:text-lavender-50/60">
                        <Ship size={14} /> {marina.yachts_count} yacht{marina.yachts_count === 1 ? '' : 's'}
                      </span>
                      <span className="font-semibold text-indigo-600 dark:text-indigo-300 group-hover:text-indigo-700">View →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
