import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Calendar, Search, Users, X, XCircle } from 'lucide-react';
import { yachtPhoto } from '@/lib/stockPhotos';

const STATUS_OPTIONS = [
  { value: '', label: 'Any status' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'completed', label: 'Completed' },
];

const SORT_OPTIONS = [
  { value: 'recent', label: 'Most recent' },
  { value: 'upcoming', label: 'Upcoming first' },
  { value: 'price_high', label: 'Price: high to low' },
  { value: 'price_low', label: 'Price: low to high' },
];

export default function Index({ bookings, filters }) {
  const { data, setData, get, processing } = useForm({
    q: filters?.q ?? '',
    status: filters?.status ?? '',
    sort: filters?.sort ?? 'recent',
  });

  const hasActiveFilters = Boolean(data.q || data.status || (data.sort && data.sort !== 'recent'));

  const submit = (e) => {
    e.preventDefault();
    get(route('bookings.index'), { preserveState: true, replace: true });
  };

  const updateAndSubmit = (key, value) => {
    setData(key, value);
    router.get(route('bookings.index'), { ...data, [key]: value }, { preserveState: true, replace: true });
  };

  const clearFilters = () => {
    setData({ q: '', status: '', sort: 'recent' });
    router.get(route('bookings.index'), {}, { preserveState: true, replace: true });
  };

  const cancel = (booking) => {
    if (confirm(`Cancel booking ${booking.reference}?`)) {
      router.patch(route('bookings.cancel', booking.id), {}, { preserveScroll: true });
    }
  };

  return (
    <AppLayout>
      <Head title="My Bookings" />

      <div className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">Booking history</h1>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Track, pay for, and manage every charter you've booked.</p>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-900/30 dark:text-lavender-50/30" />
            <input
              value={data.q}
              onChange={(e) => setData('q', e.target.value)}
              placeholder="Search by reference, yacht, or event type…"
              className="input-field pl-10"
            />
          </div>

          <select
            value={data.status}
            onChange={(e) => updateAndSubmit('status', e.target.value)}
            className="input-field sm:w-44"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <select
            value={data.sort}
            onChange={(e) => updateAndSubmit('sort', e.target.value)}
            className="input-field sm:w-48"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <button type="submit" disabled={processing} className="btn-secondary">Search</button>

          {hasActiveFilters && (
            <button type="button" onClick={clearFilters} className="flex items-center gap-1.5 text-sm font-semibold text-navy-900/50 dark:text-lavender-50/50 hover:text-rose-500">
              <XCircle size={15} /> Clear filters
            </button>
          )}
        </form>

        <div className="mt-8 space-y-4">
          {bookings.data.length === 0 && (
            <div className="surface-card p-10 text-center text-navy-900/50 dark:text-lavender-50/50">
              {hasActiveFilters ? (
                <>
                  No bookings match your search.{' '}
                  <button onClick={clearFilters} className="font-semibold text-indigo-600 dark:text-indigo-300">Clear filters</button>
                </>
              ) : (
                <>
                  No bookings yet. <Link href={route('yachts.index')} className="font-semibold text-indigo-600 dark:text-indigo-300">Browse yachts →</Link>
                </>
              )}
            </div>
          )}

          {bookings.data.map((booking) => (
            <div key={booking.id} className="surface-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <img
                src={booking.yacht?.cover_image?.path ? `/storage/${booking.yacht.cover_image.path}` : yachtPhoto(booking.yacht?.id ?? booking.id, 300).src}
                alt={booking.yacht?.name}
                onError={(ev) => {
                  const fallback = yachtPhoto(booking.yacht?.id ?? booking.id, 300).src;
                  if (ev.currentTarget.src !== fallback) ev.currentTarget.src = fallback;
                }}
                className="h-20 w-28 rounded-xl object-cover"
              />

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-display font-semibold text-navy-900 dark:text-lavender-50">{booking.yacht?.name}</p>
                  <StatusBadge status={booking.status} />
                </div>
                <p className="mt-1 flex items-center gap-4 text-sm text-navy-900/60 dark:text-lavender-50/60">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {booking.start_date} → {booking.end_date}</span>
                  <span className="flex items-center gap-1"><Users size={14} /> {booking.guest_count} guests</span>
                </p>
                <p className="mt-1 text-xs text-navy-900/40 dark:text-lavender-50/40">Ref {booking.reference}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-lg font-semibold text-navy-900 dark:text-lavender-50">${Number(booking.total_price).toLocaleString()}</span>

                <Link href={route('bookings.show', booking.id)} className="btn-secondary !px-4 !py-2 text-sm">Details</Link>

                {booking.status === 'pending' && (
                  <Link href={route('bookings.edit', booking.id)} className="btn-secondary !px-4 !py-2 text-sm">Edit</Link>
                )}

                {booking.status === 'approved' && !booking.payment && (
                  <Link href={route('payments.create', booking.id)} className="btn-primary !px-4 !py-2 text-sm">Pay now</Link>
                )}

                {['pending', 'approved'].includes(booking.status) && (
                  <button onClick={() => cancel(booking)} className="grid h-9 w-9 place-items-center rounded-full border border-navy-900/10 dark:border-white/10 text-navy-900/50 dark:text-lavender-50/50 hover:bg-lavender-50" title="Cancel booking">
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>
          ))}

          {bookings.links?.length > 3 && (
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {bookings.links.map((link, i) => (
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
      </div>
    </AppLayout>
  );
}
