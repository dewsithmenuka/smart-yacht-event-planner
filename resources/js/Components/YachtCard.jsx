import { Link } from '@inertiajs/react';
import { Users, Ruler, Heart } from 'lucide-react';
import RatingStars from './RatingStars';
import { yachtPhoto } from '@/lib/stockPhotos';

export default function YachtCard({ yacht, isFavorited = false, onToggleFavorite }) {
  const fallback = yachtPhoto(yacht.id ?? yacht.slug ?? yacht.name, 800);
  const cover = yacht.cover_image?.path
    ? `/storage/${yacht.cover_image.path}`
    : fallback.src;
  const coverAlt = yacht.cover_image?.path ? yacht.name : fallback.alt;

  return (
    <div className="surface-card overflow-hidden group">
      <div className="relative h-44 overflow-hidden">
        <img
          src={cover}
          alt={coverAlt}
          onError={(e) => {
            if (e.currentTarget.src !== fallback.src) e.currentTarget.src = fallback.src;
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {onToggleFavorite && (
          <button
            onClick={() => onToggleFavorite(yacht)}
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur transition hover:bg-white"
            aria-label="Save to wishlist"
          >
            <Heart size={16} className={isFavorited ? 'fill-rose-500 text-rose-500' : 'text-navy-900/60'} />
          </button>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">{yacht.name}</h3>
          <span className="whitespace-nowrap text-sm font-semibold text-indigo-600 dark:text-indigo-300">
            ${Number(yacht.daily_price).toLocaleString()}<span className="text-navy-900/40 dark:text-lavender-50/40">/day</span>
          </span>
        </div>

        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">{yacht.marina?.name} · {yacht.marina?.city}</p>

        <div className="mt-3 flex items-center gap-4 text-sm text-navy-900/60 dark:text-lavender-50/60">
          <span className="flex items-center gap-1"><Ruler size={14} /> {yacht.length_feet} ft</span>
          <span className="flex items-center gap-1"><Users size={14} /> {yacht.capacity} guests</span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <RatingStars rating={yacht.average_rating} reviewCount={yacht.review_count} />
          <Link
            href={route('yachts.show', yacht.slug)}
            className="text-sm font-semibold text-indigo-600 dark:text-indigo-300 hover:text-indigo-700"
          >
            View →
          </Link>
        </div>
      </div>
    </div>
  );
}
