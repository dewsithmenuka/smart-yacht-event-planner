import { Link } from '@inertiajs/react';
import { Anchor } from 'lucide-react';
import ThemeToggle from '@/Components/ThemeToggle';
import { yachtPhoto } from '@/lib/stockPhotos';

/**
 * Mirrors the "Sign up & Login screens" mockup: a hero yacht photo up top,
 * flowing into a white rounded card that holds the form.
 */
export default function AuthCardLayout({ title, children }) {
  const hero = yachtPhoto('auth-hero', 900);

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-[2rem] bg-white dark:bg-navy-800 shadow-2xl">
        <div className="relative h-48">
          <img
            src={hero.src}
            alt={hero.alt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
          <Link
            href={route('home')}
            className="absolute left-5 top-5 flex items-center gap-2 text-white"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 backdrop-blur">
              <Anchor size={14} />
            </span>
            <span className="font-display text-sm font-semibold tracking-wide">Smart Yacht</span>
          </Link>
          <ThemeToggle className="absolute right-5 top-5 bg-white/20 backdrop-blur !text-white hover:!bg-white/30" />
        </div>

        <div className="px-8 pb-9 pt-7">
          <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
