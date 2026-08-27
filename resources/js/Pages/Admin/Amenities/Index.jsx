import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import AdminNav from '@/Components/AdminNav';
import { Pencil, Plus, Sparkles, Trash2 } from 'lucide-react';

export default function AdminAmenitiesIndex({ amenities }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const { data, setData, post, put, processing, reset } = useForm({ name: '', icon: '' });

  const startEdit = (amenity) => {
    setEditing(amenity.id);
    setShowForm(true);
    setData({ name: amenity.name, icon: amenity.icon ?? '' });
  };

  const submit = (e) => {
    e.preventDefault();
    const onSuccess = () => { reset(); setShowForm(false); setEditing(null); };
    if (editing) {
      put(route('admin.amenities.update', editing), { onSuccess });
    } else {
      post(route('admin.amenities.store'), { onSuccess });
    }
  };

  const destroy = (amenity) => {
    if (confirm(`Remove "${amenity.name}"? It will be unassigned from every yacht.`)) {
      router.delete(route('admin.amenities.destroy', amenity.id));
    }
  };

  return (
    <AppLayout>
      <Head title="Manage Amenities" />
      <div className="mx-auto max-w-3xl px-6 py-12">
        <AdminNav active="amenities" />

        <div className="mt-6 flex items-center justify-between">
          <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">Amenities</h1>
          <button onClick={() => { setEditing(null); reset(); setShowForm((s) => !s); }} className="btn-primary !px-5 !py-2.5">
            <Plus size={15} className="mr-1.5" /> Add amenity
          </button>
        </div>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">
          Assign amenities to a specific yacht from the Yacht form under Admin → Yachts.
        </p>

        {showForm && (
          <form onSubmit={submit} className="surface-card mt-4 grid grid-cols-2 gap-3 p-5">
            <input required placeholder="Name (e.g. Jacuzzi)" className="input-field" value={data.name} onChange={(e) => setData('name', e.target.value)} />
            <input placeholder="Icon key (optional)" className="input-field" value={data.icon} onChange={(e) => setData('icon', e.target.value)} />
            <button disabled={processing} className="btn-primary col-span-2">{editing ? 'Save changes' : 'Save amenity'}</button>
          </form>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {amenities.map((a) => (
            <div key={a.id} className="surface-card flex items-center justify-between p-4">
              <div className="flex items-center gap-2">
                <Sparkles size={15} className="text-indigo-600 dark:text-indigo-300" />
                <div>
                  <p className="font-semibold text-navy-900 dark:text-lavender-50">{a.name}</p>
                  <p className="text-xs text-navy-900/40 dark:text-lavender-50/40">{a.yachts_count} yacht(s)</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => startEdit(a)} className="text-navy-900/30 dark:text-lavender-50/30 hover:text-indigo-600"><Pencil size={14} /></button>
                <button onClick={() => destroy(a)} className="text-navy-900/30 dark:text-lavender-50/30 hover:text-rose-500"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
