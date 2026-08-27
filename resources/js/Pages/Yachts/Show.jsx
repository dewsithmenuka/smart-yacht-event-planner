import { Head, Link, router, useForm } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { Heart, Mail, Wifi } from 'lucide-react';
import AppLayout from '@/Layouts/AppLayout';
import RatingStars from '@/Components/RatingStars';
import WeatherWidget from '@/Components/WeatherWidget';
import { yachtPhoto, yachtGallery } from '@/lib/stockPhotos';

export default function Show({ yacht, isFavorited }) {
  const [favorited, setFavorited] = useState(isFavorited);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
    return diff > 0 ? Math.ceil(diff) + 1 : 0;
  }, [checkIn, checkOut]);

  const total = nights ? nights * Number(yacht.daily_price) : Number(yacht.daily_price);

  const toggleFavorite = () => {
    setFavorited((f) => !f); // optimistic
    router.post(route('favorites.toggle', yacht.id), {}, { preserveScroll: true, preserveState: true });
  };

  const fallbackCover = yachtPhoto(yacht.id ?? yacht.slug ?? yacht.name, 1200);
  const cover = yacht.images?.[0]?.path
    ? `/storage/${yacht.images[0].path}`
    : fallbackCover.src;
  const coverAlt = yacht.images?.[0]?.path ? yacht.name : fallbackCover.alt;
  const gallery = yacht.images?.length ? [] : yachtGallery(yacht.id ?? yacht.slug ?? yacht.name, 4, 600);

  return (
    <AppLayout>
      <Head title={yacht.name} />

      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="relative h-72 overflow-hidden rounded-xl2 sm:h-96">
          <img
            src={cover}
            alt={coverAlt}
            onError={(e) => {
              if (e.currentTarget.src !== fallbackCover.src) e.currentTarget.src = fallbackCover.src;
            }}
            className="h-full w-full object-cover"
          />
          <button
            onClick={toggleFavorite}
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/90 backdrop-blur hover:bg-white"
          >
            <Heart size={18} className={favorited ? 'fill-rose-500 text-rose-500' : 'text-navy-900/60'} />
          </button>
        </div>

        {gallery.length > 0 && (
          <div className="mt-3 grid grid-cols-4 gap-3">
            {gallery.map((img, i) => (
              <div key={i} className="h-20 overflow-hidden rounded-xl sm:h-24">
                <img src={img.src} alt={img.alt} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">{yacht.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-navy-900/60 dark:text-lavender-50/60">
              <RatingStars rating={yacht.average_rating} reviewCount={yacht.review_count} />
              <span>{yacht.length_feet} feet</span>
              <span>{yacht.capacity} guests</span>
              <span>{yacht.marina?.name} / {yacht.marina?.city}</span>
            </div>

            <p className="mt-6 leading-relaxed text-navy-900/70 dark:text-lavender-50/70">{yacht.description}</p>

            <div className="mt-6">
              <WeatherWidget marinaId={yacht.marina?.id} />
            </div>

            {yacht.manager && (
              <div className="mt-8 flex items-center justify-between rounded-xl2 border border-navy-900/10 dark:border-white/10 p-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-navy-900/40 dark:text-lavender-50/40">Owner</p>
                  <p className="font-semibold text-navy-900 dark:text-lavender-50">{yacht.manager.name}</p>
                </div>
                <Mail className="text-navy-900/40 dark:text-lavender-50/40" size={18} />
              </div>
            )}

            {yacht.amenities?.length > 0 && (
              <div className="mt-8">
                <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Amenities</h2>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {yacht.amenities.map((a) => (
                    <div key={a.id} className="flex items-center gap-2 rounded-xl bg-white dark:bg-navy-800 px-3 py-2.5 text-sm text-navy-900/70 dark:text-lavender-50/70 shadow-sm">
                      <Wifi size={14} className="text-indigo-600 dark:text-indigo-300" /> {a.name}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <ReviewList yacht={yacht} />
          </div>

          {/* Booking widget */}
          <aside className="surface-card sticky top-24 h-fit p-6">
            <p className="text-2xl font-semibold text-navy-900 dark:text-lavender-50">
              ${Number(yacht.daily_price).toLocaleString()}
              <span className="text-sm font-normal text-navy-900/40 dark:text-lavender-50/40"> / day</span>
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Check In</label>
                <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="input-field !py-2.5 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Check Out</label>
                <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="input-field !py-2.5 text-sm" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-navy-900/10 dark:border-white/10 pt-4">
              <span className="text-sm text-navy-900/60 dark:text-lavender-50/60">Total Payment</span>
              <span className="text-lg font-semibold text-navy-900 dark:text-lavender-50">${total.toLocaleString()}</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button className="btn-secondary">Reserve</button>
              <Link
                href={route('bookings.create', yacht.slug)}
                data={{ start_date: checkIn, end_date: checkOut }}
                className="btn-primary"
              >
                Book
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}

function ReviewList({ yacht }) {
  const { data, setData, post, processing, reset } = useForm({ rating: 5, comment: '' });

  const submit = (e) => {
    e.preventDefault();
    post(route('reviews.store', yacht.id), { preserveScroll: true, onSuccess: () => reset('comment') });
  };

  return (
    <div className="mt-10">
      <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Reviews</h2>

      <form onSubmit={submit} className="mt-3 flex flex-col gap-3 rounded-xl2 border border-navy-900/10 dark:border-white/10 p-4 sm:flex-row sm:items-center">
        <select value={data.rating} onChange={(e) => setData('rating', e.target.value)} className="input-field sm:w-28">
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}
        </select>
        <input
          value={data.comment}
          onChange={(e) => setData('comment', e.target.value)}
          placeholder="Share your experience…"
          className="input-field flex-1"
        />
        <button disabled={processing} className="btn-primary sm:w-32">Post</button>
      </form>

      <div className="mt-4 space-y-4">
        {yacht.reviews?.length ? yacht.reviews.map((r) => (
          <div key={r.id} className="rounded-xl2 bg-white dark:bg-navy-800 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-navy-900 dark:text-lavender-50">{r.user?.name}</p>
              <RatingStars rating={r.rating} />
            </div>
            {r.comment && <p className="mt-1 text-sm text-navy-900/70 dark:text-lavender-50/70">{r.comment}</p>}
          </div>
        )) : (
          <p className="text-sm text-navy-900/50 dark:text-lavender-50/50">No reviews yet — be the first to share your trip.</p>
        )}
      </div>
    </div>
  );
}
