import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Paperclip } from 'lucide-react';

export default function SupportShow({ ticket }) {
  const { data, setData, post, processing, reset } = useForm({ message: '', attachment: null });

  const submit = (e) => {
    e.preventDefault();
    post(route('support.reply', ticket.id), {
      forceFormData: true,
      onSuccess: () => reset(),
    });
  };

  return (
    <AppLayout>
      <Head title={ticket.subject} />
      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy-900 dark:text-lavender-50">{ticket.subject}</h1>
            <p className="mt-1 text-sm text-navy-900/50 dark:text-lavender-50/50">{ticket.reference} · opened by {ticket.user?.name}</p>
          </div>
          <StatusBadge status={ticket.status} />
        </div>

        <div className="surface-card mt-6 p-5">
          <p className="text-sm text-navy-900/80 dark:text-lavender-50/80">{ticket.message}</p>
        </div>

        <div className="mt-6 space-y-4">
          {ticket.replies.map((r) => (
            <div key={r.id} className="surface-card p-4">
              <p className="text-xs font-semibold text-navy-900/50 dark:text-lavender-50/50">{r.user?.name}</p>
              <p className="mt-1 text-sm text-navy-900/80 dark:text-lavender-50/80">{r.message}</p>
              {r.attachment_path && (
                <a href={`/storage/${r.attachment_path}`} className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                  <Paperclip size={12} /> Attachment
                </a>
              )}
            </div>
          ))}
        </div>

        {ticket.status !== 'closed' && (
          <form onSubmit={submit} className="surface-card mt-6 space-y-3 p-5" encType="multipart/form-data">
            <textarea
              rows={3}
              className="input-field"
              placeholder="Write a reply…"
              value={data.message}
              onChange={(e) => setData('message', e.target.value)}
              required
            />
            <input type="file" onChange={(e) => setData('attachment', e.target.files[0])} className="text-sm" />
            <button disabled={processing} className="btn-primary">Send reply</button>
          </form>
        )}
      </div>
    </AppLayout>
  );
}
