import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';

export default function AdminSettingsIndex({ settings }) {
  const { data, setData, patch, processing } = useForm({
    site_name: settings.site_name ?? '',
    currency: settings.currency ?? 'USD',
    timezone: settings.timezone ?? 'Europe/Monaco',
    cancellation_policy: settings.cancellation_policy ?? '',
    booking_tax_rate: settings.booking_tax_rate ?? 5,
  });

  const submit = (e) => {
    e.preventDefault();
    patch(route('admin.settings.update'));
  };

  return (
    <AppLayout>
      <Head title="System Settings" />
      <div className="mx-auto max-w-2xl px-6 py-12">
        <AdminNav active="settings" />
        <h1 className="mt-6 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">System settings</h1>

        <form onSubmit={submit} className="surface-card mt-6 space-y-4 p-7">
          <Field label="Website name" value={data.site_name} onChange={(v) => setData('site_name', v)} />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Currency" value={data.currency} onChange={(v) => setData('currency', v.toUpperCase())} />
            <Field label="Time zone" value={data.timezone} onChange={(v) => setData('timezone', v)} />
          </div>
          <Field label="Booking tax rate (%)" type="number" value={data.booking_tax_rate} onChange={(v) => setData('booking_tax_rate', v)} />
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Cancellation policy</label>
            <textarea rows={3} className="input-field" value={data.cancellation_policy} onChange={(e) => setData('cancellation_policy', e.target.value)} />
          </div>
          <button disabled={processing} className="btn-primary">Save settings</button>
        </form>
      </div>
    </AppLayout>
  );
}

function Field({ label, value, onChange, type = 'text' }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">{label}</label>
      <input type={type} className="input-field" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
