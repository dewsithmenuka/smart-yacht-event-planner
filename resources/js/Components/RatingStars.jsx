import { Star } from 'lucide-react';

export default function RatingStars({ rating = 0, reviewCount, size = 14 }) {
  return (
    <div className="flex items-center gap-1 text-sm text-navy-900/70 dark:text-lavender-50/70">
      <Star size={size} className="fill-amber-500 text-amber-500" />
      <span className="font-semibold text-navy-900 dark:text-lavender-50">{Number(rating).toFixed(1)}</span>
      {typeof reviewCount === 'number' && <span>({reviewCount} reviews)</span>}
    </div>
  );
}
