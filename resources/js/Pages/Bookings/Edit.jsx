import { Head, useForm } from '@inertiajs/react';
import { useMemo } from 'react';
import AppLayout from '@/Layouts/AppLayout';

export default function Edit({ booking }) {
  const yacht = booking.yacht;
  const { data, setData, put, processing, errors } = useForm({
    start_date: booking.start_date,
    end_date: booking.end_date,
    start_time: booking.start_time ?? '',
    end_time: booking.end_time ?? '',
    guest_count: booking.guest_count,
    event_type: booking.event_type ?? '',
    special_requests: booking.special_requests ?? '',
  });

  const days = useMemo(() => {
    if (!data.start_date || !data.end_date) return 0;
    const diff = (new Date(data.end_date) - new Date(data.start_date)) / (1000 * 60 * 60 * 24);
    return diff >= 0 ? diff + 1 : 0;
  }, [data.start_date, data.end_date]);

  const total = days * Number(yacht.daily_price);

  const submit = (e) => {
    e.preventDefault();
    put(route('bookings.update', booking.id));
  };

  return (
    <AppLayout>
      <Head title={`Edit booking ${booking.reference}`} />

      <div className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">Edit Booking</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">{yacht.name}</h1>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">{yacht.marina?.name}, {yacht.marina?.city} · Ref {booking.reference}</p>

        <form onSubmit={submit} className="surface-card mt-8 space-y-5 p-7">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Start date</label>
              <input type="date" className="input-field" value={data.start_date} onChange={(e) => setData('start_date', e.target.value)} />
              {errors.start_date && <p className="mt-1 text-xs text-rose-500">{errors.start_date}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">End date</label>
              <input type="date" className="input-field" value={data.end_date} onChange={(e) => setData('end_date', e.target.value)} />
              {errors.end_date && <p className="mt-1 text-xs text-rose-500">{errors.end_date}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Start time</label>
              <input type="time" className="input-field" value={data.start_time} onChange={(e) => setData('start_time', e.target.value)} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">End time</label>
              <input type="time" className="input-field" value={data.end_time} onChange={(e) => setData('end_time', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Guests</label>
              <input
                type="number"
                min="1"
                max={yacht.capacity}
                className="input-field"
                value={data.guest_count}
                onChange={(e) => setData('guest_count', e.target.value)}
              />
              {errors.guest_count && <p className="mt-1 text-xs text-rose-500">{errors.guest_count}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Event type</label>
              <select className="input-field" value={data.event_type} onChange={(e) => setData('event_type', e.target.value)}>
                <option value="">Select…</option>
                {['Birthday', 'Corporate', 'Wedding', 'Anniversary', 'Sunset Cruise'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Special requests</label>
            <textarea
              rows={3}
              className="input-field"
              value={data.special_requests}
              onChange={(e) => setData('special_requests', e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between rounded-xl2 bg-lavender-100 dark:bg-navy-950 px-5 py-4">
            <span className="text-sm text-navy-900/60 dark:text-lavender-50/60">{days || 0} day(s) × ${Number(yacht.daily_price).toLocaleString()}</span>
            <span className="text-xl font-semibold text-navy-900 dark:text-lavender-50">${total.toLocaleString()}</span>
          </div>

          <button type="submit" disabled={processing} className="btn-primary w-full !py-3.5">
            Save changes
          </button>
        </form>
      </div>
    </AppLayout>
  );
}
