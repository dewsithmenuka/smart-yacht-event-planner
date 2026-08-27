import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { CreditCard, Landmark } from 'lucide-react';

export default function Pay({ booking }) {
  const { data, setData, post, processing } = useForm({ payment_method: 'card' });

  const submit = (e) => {
    e.preventDefault();
    post(route('payments.store', booking.id));
  };

  return (
    <AppLayout>
      <Head title="Payment" />

      <div className="mx-auto max-w-lg px-6 py-14">
        <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Complete payment</h1>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Booking {booking.reference} · {booking.yacht?.name}</p>

        <form onSubmit={submit} className="surface-card mt-6 space-y-5 p-7">
          <p className="rounded-xl2 bg-lavender-100 dark:bg-navy-950 px-4 py-3 text-xs text-navy-900/50 dark:text-lavender-50/50">
            This is a simulated payment gateway for demo purposes — no real card is charged.
          </p>

          <div className="grid grid-cols-2 gap-3">
            {[
              { key: 'card', label: 'Card', icon: CreditCard },
              { key: 'bank_transfer', label: 'Bank transfer', icon: Landmark },
            ].map(({ key, label, icon: Icon }) => (
              <button
                type="button"
                key={key}
                onClick={() => setData('payment_method', key)}
                className={`flex flex-col items-center gap-2 rounded-xl2 border p-4 text-sm font-medium transition ${
                  data.payment_method === key ? 'border-indigo-600 bg-indigo-600/5 text-indigo-700 dark:text-indigo-300' : 'border-navy-900/10 text-navy-900/60 dark:border-white/10 dark:text-lavender-50/60'
                }`}
              >
                <Icon size={20} /> {label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-navy-900/10 dark:border-white/10 pt-4">
            <span className="text-sm text-navy-900/60 dark:text-lavender-50/60">Total due</span>
            <span className="text-xl font-semibold text-navy-900 dark:text-lavender-50">${Number(booking.total_price).toLocaleString()}</span>
          </div>

          <button type="submit" disabled={processing} className="btn-primary w-full !py-3.5">
            Pay ${Number(booking.total_price).toLocaleString()}
          </button>
        </form>
      </div>
    </AppLayout>
  );
}
