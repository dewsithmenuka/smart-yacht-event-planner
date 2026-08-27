import { Head, Link } from '@inertiajs/react';
import { AlertTriangle } from 'lucide-react';

export default function ServerError({ message }) {
  return (
    <div className="grid min-h-screen place-items-center bg-lavender-100 dark:bg-navy-950 px-4">
      <Head title="Something went wrong" />
      <div className="surface-card max-w-md p-10 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400">
          <AlertTriangle size={26} />
        </div>
        <p className="mt-5 font-display text-5xl font-semibold text-navy-900 dark:text-lavender-50">500</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Something went wrong</h1>
        <p className="mt-2 text-sm text-navy-900/60 dark:text-lavender-50/60">
          {message || "Our side, not yours — an unexpected error occurred. Please try again in a moment."}
        </p>
        <Link href={route('home')} className="btn-primary mt-6 inline-flex">
          Back to home
        </Link>
      </div>
    </div>
  );
}
