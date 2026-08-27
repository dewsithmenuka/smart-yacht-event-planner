import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function SupportCreate({ bookings }) {
  const { data, setData, post, processing, errors } = useForm({
    subject: '', message: '', booking_id: '',
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('support.store'));
  };

  return (
    <AppLayout>
      <Head title="New support ticket" />
      <div className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">New support ticket</h1>

        <form onSubmit={submit} className="surface-card mt-6 space-y-4 p-7">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Related booking (optional)</label>
            <select className="input-field" value={data.booking_id} onChange={(e) => setData('booking_id', e.target.value)}>
              <option value="">None</option>
              {bookings.map((b) => <option key={b.id} value={b.id}>{b.reference}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Subject</label>
            <input className="input-field" value={data.subject} onChange={(e) => setData('subject', e.target.value)} required />
            {errors.subject && <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Message</label>
            <textarea rows={5} className="input-field" value={data.message} onChange={(e) => setData('message', e.target.value)} required />
            {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message}</p>}
          </div>
          <button disabled={processing} className="btn-primary w-full !py-3.5">Submit ticket</button>
        </form>
      </div>
    </AppLayout>
  );
}
