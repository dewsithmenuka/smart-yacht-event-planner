import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';

export default function AdminMarinasIndex({ marinas, filters }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [q, setQ] = useState(filters?.q ?? '');
  const { data, setData, post, put, processing, reset } = useForm({ name: '', city: '', latitude: '', longitude: '' });

  const runSearch = (e) => {
    e.preventDefault();
    router.get(route('admin.marinas.index'), { q }, { preserveState: true });
  };

  const startEdit = (marina) => {
    setEditing(marina.id);
    setShowForm(true);
    setData({ name: marina.name, city: marina.city, latitude: marina.latitude, longitude: marina.longitude });
  };

  const submit = (e) => {
    e.preventDefault();
    const onSuccess = () => { reset(); setShowForm(false); setEditing(null); };
    if (editing) {
      put(route('admin.marinas.update', editing), { onSuccess });
    } else {
      post(route('admin.marinas.store'), { onSuccess });
    }
  };

  const destroy = (marina) => {
    if (confirm(`Remove ${marina.name}?`)) router.delete(route('admin.marinas.destroy', marina.id));
  };

  return (
    <AppLayout>
      <Head title="Manage Marinas" />
      <div className="mx-auto max-w-4xl px-6 py-12">
        <AdminNav active="marinas" />

        <div className="mt-6 flex items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Marinas</h1>
          <button onClick={() => { setEditing(null); reset(); setShowForm((s) => !s); }} className="btn-primary !px-5 !py-2.5">
            <Plus size={15} className="mr-1.5" /> Add marina
          </button>
        </div>

        <form onSubmit={runSearch} className="relative mt-4">
          <Search size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-900/30 dark:text-lavender-50/30" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search marinas by name or city…"
            className="input-field pl-10"
          />
        </form>

        {showForm && (
          <form onSubmit={submit} className="surface-card mt-4 grid grid-cols-2 gap-3 p-5">
            <input required placeholder="Name" className="input-field" value={data.name} onChange={(e) => setData('name', e.target.value)} />
            <input required placeholder="City" className="input-field" value={data.city} onChange={(e) => setData('city', e.target.value)} />
            <input required type="number" step="0.0000001" placeholder="Latitude" className="input-field" value={data.latitude} onChange={(e) => setData('latitude', e.target.value)} />
            <input required type="number" step="0.0000001" placeholder="Longitude" className="input-field" value={data.longitude} onChange={(e) => setData('longitude', e.target.value)} />
            <button disabled={processing} className="btn-primary col-span-2">{editing ? 'Save changes' : 'Save marina'}</button>
          </form>
        )}

        <div className="mt-6 space-y-3">
          {marinas.length === 0 && (
            <div className="surface-card p-8 text-center text-navy-900/50 dark:text-lavender-50/50">No marinas match your search.</div>
          )}
          {marinas.map((m) => (
            <div key={m.id} className="surface-card flex items-center justify-between p-4">
              <Link href={route('admin.marinas.show', m.id)} className="flex-1">
                <p className="font-semibold text-navy-900 dark:text-lavender-50">{m.name}</p>
                <p className="text-sm text-navy-900/50 dark:text-lavender-50/50">{m.city} · {m.yachts_count} yachts</p>
              </Link>
              <div className="flex items-center gap-3">
                <button onClick={() => startEdit(m)} className="text-navy-900/30 dark:text-lavender-50/30 hover:text-indigo-600"><Pencil size={16} /></button>
                <button onClick={() => destroy(m)} className="text-navy-900/30 dark:text-lavender-50/30 hover:text-rose-500"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
