import { Head, Link } from '@inertiajs/react';
import { Compass } from 'lucide-react';

export default function NotFound({ message }) {
  return (
    <div className="grid min-h-screen place-items-center bg-lavender-100 dark:bg-navy-950 px-4">
      <Head title="Page not found" />
      <div className="surface-card max-w-md p-10 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-indigo-100 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
          <Compass size={26} />
        </div>
        <p className="mt-5 font-display text-5xl font-semibold text-navy-900 dark:text-lavender-50">404</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Lost at sea</h1>
        <p className="mt-2 text-sm text-navy-900/60 dark:text-lavender-50/60">
          {message || "We couldn't find the page you're looking for. It may have moved or never existed."}
        </p>
        <Link href={route('home')} className="btn-primary mt-6 inline-flex">
          Back to home
        </Link>
      </div>
    </div>
  );
}
