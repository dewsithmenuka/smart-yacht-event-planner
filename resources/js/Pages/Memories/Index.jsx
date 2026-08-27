import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Film, FileText, Grid3x3, ListTree, Trash2, Upload } from 'lucide-react';

const TYPE_ICON = { photo: null, video: Film, pdf: FileText, document: FileText };

export default function MemoriesIndex({ memories, view: initialView }) {
  const [view, setView] = useState(initialView ?? 'gallery');
  const [showUpload, setShowUpload] = useState(false);

  const { data, setData, post, processing, reset } = useForm({
    title: '', caption: '', event_date: '', files: [],
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('memories.store'), {
      forceFormData: true,
      onSuccess: () => { reset(); setShowUpload(false); },
    });
  };

  const remove = (memory) => {
    if (confirm(`Delete "${memory.title}"?`)) {
      router.delete(route('memories.destroy', memory.id));
    }
  };

  const sorted = view === 'timeline'
    ? [...memories].sort((a, b) => new Date(b.event_date ?? b.created_at) - new Date(a.event_date ?? a.created_at))
    : memories;

  return (
    <AppLayout>
      <Head title="Memory Vault" />

      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">Memory Vault</h1>
            <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Photos, videos, and documents from every charter.</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-full bg-white dark:bg-navy-800 p-1 shadow-sm">
              <button onClick={() => setView('gallery')} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm ${view === 'gallery' ? 'bg-indigo-600 text-white' : 'text-navy-900/60 dark:text-lavender-50/60'}`}>
                <Grid3x3 size={14} /> Gallery
              </button>
              <button onClick={() => setView('timeline')} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm ${view === 'timeline' ? 'bg-indigo-600 text-white' : 'text-navy-900/60 dark:text-lavender-50/60'}`}>
                <ListTree size={14} /> Timeline
              </button>
            </div>
            <button onClick={() => setShowUpload((s) => !s)} className="btn-primary !px-5 !py-2.5">
              <Upload size={15} className="mr-1.5" /> Upload
            </button>
          </div>
        </div>

        {showUpload && (
          <form onSubmit={submit} className="surface-card mt-6 space-y-4 p-6" encType="multipart/form-data">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Title</label>
                <input className="input-field" value={data.title} onChange={(e) => setData('title', e.target.value)} placeholder="Sunset cruise with the team" required />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Event date</label>
                <input type="date" className="input-field" value={data.event_date} onChange={(e) => setData('event_date', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Caption</label>
              <textarea className="input-field" rows={2} value={data.caption} onChange={(e) => setData('caption', e.target.value)} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
                Files (photos, videos, PDFs, documents)
              </label>
              <input
                type="file"
                multiple
                accept="image/*,video/*,.pdf,.doc,.docx"
                onChange={(e) => setData('files', Array.from(e.target.files))}
                className="input-field file:mr-3 file:rounded-full file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
              />
            </div>
            <button disabled={processing} className="btn-primary">Save to vault</button>
          </form>
        )}

        {view === 'gallery' ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((m) => <MemoryCard key={m.id} memory={m} onDelete={remove} />)}
          </div>
        ) : (
          <div className="mt-8 space-y-8 border-l-2 border-navy-900/10 dark:border-white/10 pl-6">
            {sorted.map((m) => (
              <div key={m.id} className="relative">
                <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-indigo-600" />
                <p className="text-xs font-semibold uppercase tracking-wide text-navy-900/40 dark:text-lavender-50/40">
                  {m.event_date ?? m.created_at?.slice(0, 10)}
                </p>
                <MemoryCard memory={m} onDelete={remove} compact />
              </div>
            ))}
          </div>
        )}

        {sorted.length === 0 && (
          <div className="surface-card mt-8 p-12 text-center text-navy-900/50 dark:text-lavender-50/50">
            No memories saved yet — upload your first photo above.
          </div>
        )}
      </div>
    </AppLayout>
  );
}

function MemoryCard({ memory, onDelete, compact }) {
  return (
    <div className="surface-card overflow-hidden">
      {memory.files?.length > 0 && (
        <div className="grid grid-cols-3 gap-0.5">
          {memory.files.slice(0, 3).map((f) => (
            <div key={f.id} className="aspect-square bg-navy-900/5">
              {f.type === 'photo' ? (
                <img src={`/storage/${f.path}`} alt={f.original_name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-navy-900/30 dark:text-lavender-50/30">
                  {f.type === 'video' ? <Film size={20} /> : <FileText size={20} />}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="p-4">
        <div className="flex items-start justify-between">
          <p className="font-display font-semibold text-navy-900 dark:text-lavender-50">{memory.title}</p>
          <button onClick={() => onDelete(memory)} className="text-navy-900/30 dark:text-lavender-50/30 hover:text-rose-500"><Trash2 size={15} /></button>
        </div>
        {memory.caption && <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">{memory.caption}</p>}
        {memory.yacht && <p className="mt-2 text-xs text-navy-900/40 dark:text-lavender-50/40">{memory.yacht.name}</p>}
      </div>
    </div>
  );
}
