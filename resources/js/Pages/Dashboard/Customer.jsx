import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import YachtCard from '@/Components/YachtCard';
import StatusBadge from '@/Components/StatusBadge';

export default function CustomerDashboard({ upcomingBookings, favoriteYachts }) {
  return (
    <AppLayout>
      <Head title="Dashboard" />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">Welcome back</h1>

        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Upcoming bookings</h2>
          <div className="mt-3 space-y-3">
            {upcomingBookings.length === 0 && <p className="text-sm text-navy-900/50 dark:text-lavender-50/50">Nothing booked yet — go find a yacht.</p>}
            {upcomingBookings.map((b) => (
              <div key={b.id} className="surface-card flex items-center justify-between p-4">
                <div>
                  <p className="font-semibold text-navy-900 dark:text-lavender-50">{b.yacht?.name}</p>
                  <p className="text-sm text-navy-900/50 dark:text-lavender-50/50">{b.start_date} → {b.end_date}</p>
                </div>
                <StatusBadge status={b.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Your favorites</h2>
            <Link href={route('yachts.index')} className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Browse more →</Link>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteYachts.map((y) => <YachtCard key={y.id} yacht={y} isFavorited />)}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
