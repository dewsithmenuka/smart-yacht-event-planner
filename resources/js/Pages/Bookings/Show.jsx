import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Calendar, Clock, Users } from 'lucide-react';

export default function Show({ booking }) {
  return (
    <AppLayout>
      <Head title={`Booking ${booking.reference}`} />

      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Booking {booking.reference}</h1>
            <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">{booking.yacht?.name} · {booking.yacht?.marina?.name}</p>
          </div>
          <StatusBadge status={booking.status} />
        </div>

        <div className="surface-card mt-6 grid grid-cols-2 gap-6 p-7 sm:grid-cols-4">
          <Detail icon={Calendar} label="Start" value={booking.start_date} />
          <Detail icon={Calendar} label="End" value={booking.end_date} />
          <Detail icon={Clock} label="Time" value={booking.start_time ? `${booking.start_time} – ${booking.end_time ?? ''}` : '—'} />
          <Detail icon={Users} label="Guests" value={booking.guest_count} />
        </div>

        <div className="surface-card mt-4 p-7">
          <div className="flex items-center justify-between">
            <span className="text-sm text-navy-900/60 dark:text-lavender-50/60">Event type</span>
            <span className="font-medium text-navy-900 dark:text-lavender-50">{booking.event_type || '—'}</span>
          </div>
          {booking.special_requests && (
            <div className="mt-3 border-t border-navy-900/10 dark:border-white/10 pt-3">
              <span className="text-sm text-navy-900/60 dark:text-lavender-50/60">Special requests</span>
              <p className="mt-1 text-sm text-navy-900 dark:text-lavender-50">{booking.special_requests}</p>
            </div>
          )}
          <div className="mt-3 flex items-center justify-between border-t border-navy-900/10 dark:border-white/10 pt-3">
            <span className="text-sm text-navy-900/60 dark:text-lavender-50/60">Total price</span>
            <span className="text-xl font-semibold text-navy-900 dark:text-lavender-50">${Number(booking.total_price).toLocaleString()}</span>
          </div>
        </div>

        {booking.payment && (
          <div className="surface-card mt-4 p-7">
            <h2 className="font-display font-semibold text-navy-900 dark:text-lavender-50">Payment</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Detail label="Transaction ID" value={booking.payment.transaction_id} />
              <Detail label="Method" value={booking.payment.payment_method} />
              <Detail label="Status" value={booking.payment.payment_status} />
              <Detail label="Amount" value={`$${Number(booking.payment.amount).toLocaleString()}`} />
            </div>
            <Link href={route('payments.receipt', booking.payment.id)} className="btn-secondary mt-4 inline-flex !px-4 !py-2 text-sm">
              View receipt
            </Link>
          </div>
        )}

        <div className="mt-6 flex gap-3">
          {booking.status === 'pending' && (
            <Link href={route('bookings.edit', booking.id)} className="btn-secondary">Edit booking</Link>
          )}
          {booking.status === 'approved' && !booking.payment && (
            <Link href={route('payments.create', booking.id)} className="btn-primary">Pay now</Link>
          )}
          <Link href={route('bookings.index')} className="text-sm font-semibold text-navy-900/50 dark:text-lavender-50/50 hover:text-navy-900 self-center">
            ← Back to booking history
          </Link>
        </div>

        {booking.status_history?.length > 0 && (
          <div className="surface-card mt-6 p-7">
            <h2 className="font-display font-semibold text-navy-900 dark:text-lavender-50">Status history</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {booking.status_history.map((h) => (
                <li key={h.id} className="flex items-center justify-between border-b border-navy-900/5 dark:border-white/5 pb-2 last:border-0">
                  <span>{h.from_status ?? 'new'} → {h.to_status}</span>
                  <span className="text-navy-900/40 dark:text-lavender-50/40">{h.note}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy-900/40 dark:text-lavender-50/40">
        {Icon && <Icon size={13} />} {label}
      </p>
      <p className="mt-1 font-medium text-navy-900 dark:text-lavender-50">{value}</p>
    </div>
  );
}
