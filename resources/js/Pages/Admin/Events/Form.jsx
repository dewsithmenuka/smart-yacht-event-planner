import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';

export default function AdminEventForm({ event, marinas, yachts }) {
  const isEdit = !!event;
  const { data, setData, post, put, processing, errors } = useForm({
    title: event?.title ?? '',
    description: event?.description ?? '',
    marina_id: event?.marina_id ?? '',
    yacht_id: event?.yacht_id ?? '',
    event_date: event?.event_date ?? '',
    start_time: event?.start_time ?? '',
    end_time: event?.end_time ?? '',
    capacity: event?.capacity ?? '',
    status: event?.status ?? 'draft',
  });

  const submit = (e) => {
    e.preventDefault();
    if (isEdit) {
      put(route('admin.events.update', event.id));
    } else {
      post(route('admin.events.store'));
    }
  };

  return (
    <AppLayout>
      <Head title={isEdit ? `Edit ${event.title}` : 'Create event'} />
      <div className="mx-auto max-w-2xl px-6 py-12">
        <AdminNav active="events" />
        <h1 className="mt-6 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">
          {isEdit ? `Edit ${event.title}` : 'Create a new event'}
        </h1>

        <form onSubmit={submit} className="surface-card mt-6 space-y-4 p-7">
          <Field label="Title" value={data.title} onChange={(v) => setData('title', v)} error={errors.title} />

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Description</label>
            <textarea rows={3} className="input-field" value={data.description} onChange={(e) => setData('description', e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select label="Assign marina" value={data.marina_id} onChange={(v) => setData('marina_id', v)} options={[['', 'Unassigned'], ...marinas.map((m) => [m.id, m.name])]} />
            <Select label="Assign yacht" value={data.yacht_id} onChange={(v) => setData('yacht_id', v)} options={[['', 'Unassigned'], ...yachts.map((y) => [y.id, y.name])]} />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Field label="Date" type="date" value={data.event_date} onChange={(v) => setData('event_date', v)} error={errors.event_date} />
            <Field label="Start time" type="time" value={data.start_time} onChange={(v) => setData('start_time', v)} />
            <Field label="End time" type="time" value={data.end_time} onChange={(v) => setData('end_time', v)} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Capacity" type="number" value={data.capacity} onChange={(v) => setData('capacity', v)} />
            <Select label="Status" value={data.status} onChange={(v) => setData('status', v)} options={[['draft', 'Draft'], ['published', 'Published'], ['cancelled', 'Cancelled'], ['completed', 'Completed']]} />
          </div>

          <button disabled={processing} className="btn-primary">{isEdit ? 'Save changes' : 'Create event'}</button>
        </form>
      </div>
    </AppLayout>
  );
}

function Field({ label, value, onChange, type = 'text', error }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">{label}</label>
      <input type={type} className="input-field" value={value} onChange={(e) => onChange(e.target.value)} />
      {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">{label}</label>
      <select className="input-field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  );
}
