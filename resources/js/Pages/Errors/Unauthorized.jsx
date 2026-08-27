import { Head, Link } from '@inertiajs/react';
import { ShieldAlert } from 'lucide-react';

export default function Unauthorized({ message }) {
  return (
    <div className="grid min-h-screen place-items-center bg-lavender-100 dark:bg-navy-950 px-4">
      <Head title="Unauthorized" />
      <div className="surface-card max-w-md p-10 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-rose-100 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400">
          <ShieldAlert size={26} />
        </div>
        <h1 className="mt-5 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Access denied</h1>
        <p className="mt-2 text-sm text-navy-900/60 dark:text-lavender-50/60">
          {message || "You don't have permission to view this page."}
        </p>
        <Link href={route('dashboard')} className="btn-primary mt-6 inline-flex">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
