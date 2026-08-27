import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { Anchor, Camera, ShieldCheck } from 'lucide-react';
import { yachtPhoto } from '@/lib/stockPhotos';

export default function Welcome() {
  const hero = yachtPhoto('welcome-hero', 1600);

  return (
    <AppLayout>
      <Head title="Smart Yacht Event Planner" />

      <section className="relative overflow-hidden bg-navy-950">
        <img
          src={hero.src}
          alt={hero.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Charter · Celebrate · Remember</p>
          <h1 className="mt-4 font-display text-4xl font-semibold sm:text-6xl">
            Plan the event. Keep the memory.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Search and book yachts across the Riviera, plan every detail of your event,
            and store every photo in your private Memory Vault afterward.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href={route('yachts.index')} className="btn-primary !px-7 !py-3.5">Browse yachts</Link>
            <Link href={route('register')} className="btn-secondary !bg-white/10 !border-white/20 !text-white !px-7 !py-3.5 hover:!bg-white/20">
              Create account
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-16 sm:grid-cols-3">
        {[
          { icon: Anchor, title: 'Book with confidence', body: 'Real-time availability, capacity checks, and instant price calculation for every yacht.' },
          { icon: ShieldCheck, title: 'Verified fleet managers', body: 'Every booking is reviewed and approved by the yacht\u2019s dedicated fleet manager.' },
          { icon: Camera, title: 'Memory Vault', body: 'Upload photos, videos, and documents from your event into a private, shareable gallery.' },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="surface-card p-6">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-indigo-600/10 text-indigo-600 dark:text-indigo-300">
              <Icon size={20} />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">{title}</h3>
            <p className="mt-1.5 text-sm text-navy-900/60 dark:text-lavender-50/60">{body}</p>
          </div>
        ))}
      </section>
    </AppLayout>
  );
}
