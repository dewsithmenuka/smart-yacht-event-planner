import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';

export default function AdminYachtForm({ yacht, marinas, managers, amenities }) {
  const isEdit = !!yacht;
  const { data, setData, post, put, processing, errors } = useForm({
    marina_id: yacht?.marina_id ?? '',
    manager_id: yacht?.manager_id ?? '',
    name: yacht?.name ?? '',
    description: yacht?.description ?? '',
    capacity: yacht?.capacity ?? 10,
    length_feet: yacht?.length_feet ?? 40,
    hourly_price: yacht?.hourly_price ?? '',
    daily_price: yacht?.daily_price ?? '',
    status: yacht?.status ?? 'active',
    amenity_ids: yacht?.amenities?.map((a) => a.id) ?? [],
    cover_image: null,
  });

  const toggleAmenity = (id) => {
    setData('amenity_ids', data.amenity_ids.includes(id)
      ? data.amenity_ids.filter((a) => a !== id)
      : [...data.amenity_ids, id]);
  };

  const submit = (e) => {
    e.preventDefault();
    const options = { forceFormData: true };
    if (isEdit) {
      post(route('admin.yachts.update', yacht.id), { ...options, method: 'put' });
    } else {
      post(route('admin.yachts.store'), options);
    }
  };

  return (
    <AppLayout>
      <Head title={isEdit ? `Edit ${yacht.name}` : 'Add yacht'} />
      <div className="mx-auto max-w-3xl px-6 py-12">
        <AdminNav active="yachts" />
        <h1 className="mt-6 font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">{isEdit ? `Edit ${yacht.name}` : 'Add a new yacht'}</h1>

        <form onSubmit={submit} className="surface-card mt-6 space-y-4 p-7" encType="multipart/form-data">
          <div className="grid grid-cols-2 gap-4">
            <Select label="Marina" value={data.marina_id} onChange={(v) => setData('marina_id', v)} options={marinas.map((m) => [m.id, m.name])} error={errors.marina_id} />
            <Select label="Fleet manager" value={data.manager_id} onChange={(v) => setData('manager_id', v)} options={[['', 'Unassigned'], ...managers.map((m) => [m.id, m.name])]} />
          </div>

          <Field label="Name" value={data.name} onChange={(v) => setData('name', v)} error={errors.name} />

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Description</label>
            <textarea rows={4} className="input-field" value={data.description} onChange={(e) => setData('description', e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Field label="Capacity" type="number" value={data.capacity} onChange={(v) => setData('capacity', v)} />
            <Field label="Length (ft)" type="number" value={data.length_feet} onChange={(v) => setData('length_feet', v)} />
            <Field label="Hourly price" type="number" value={data.hourly_price} onChange={(v) => setData('hourly_price', v)} />
            <Field label="Daily price" type="number" value={data.daily_price} onChange={(v) => setData('daily_price', v)} />
          </div>

          <Select label="Status" value={data.status} onChange={(v) => setData('status', v)} options={[['active', 'Active'], ['maintenance', 'Maintenance'], ['archived', 'Archived']]} />

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Amenities</label>
            <div className="flex flex-wrap gap-2">
              {amenities.map((a) => (
                <button
                  type="button"
                  key={a.id}
                  onClick={() => toggleAmenity(a.id)}
                  className={`rounded-full px-3 py-1.5 text-sm ${data.amenity_ids.includes(a.id) ? 'bg-indigo-600 text-white' : 'bg-lavender-100 text-navy-900/60 dark:bg-navy-800 dark:text-lavender-50/60'}`}
                >
                  {a.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Cover image</label>
            <input type="file" accept="image/*" onChange={(e) => setData('cover_image', e.target.files[0])} className="text-sm" />
          </div>

          <button disabled={processing} className="btn-primary">{isEdit ? 'Save changes' : 'Create yacht'}</button>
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

function Select({ label, value, onChange, options, error }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">{label}</label>
      <select className="input-field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
    </div>
  );
}
