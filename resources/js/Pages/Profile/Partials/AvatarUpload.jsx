import { useForm, usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { Camera, Trash2 } from 'lucide-react';

export default function AvatarUpload() {
  const { auth } = usePage().props;
  const user = auth.user;
  const fileInput = useRef(null);
  const [preview, setPreview] = useState(null);

  const { data, setData, post, processing, progress, errors, reset } = useForm({ avatar: null });
  const deleteForm = useForm({});

  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const avatarUrl = preview ?? (user.avatar_path ? `/storage/${user.avatar_path}` : null);

  const pickFile = () => fileInput.current?.click();

  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setData('avatar', file);
    setPreview(URL.createObjectURL(file));
  };

  const upload = (e) => {
    e.preventDefault();
    if (!data.avatar) return;
    post(route('profile.photo.update'), {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => reset('avatar'),
    });
  };

  const removePhoto = () => {
    if (!confirm('Remove your profile photo?')) return;
    deleteForm.delete(route('profile.photo.destroy'), { preserveScroll: true });
  };

  return (
    <section className="surface-card p-7">
      <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Profile photo</h2>
      <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">A clear photo helps fleet managers recognize you at the marina.</p>

      <div className="mt-5 flex items-center gap-5">
        <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full bg-indigo-600 text-xl font-semibold text-white">
          {avatarUrl ? (
            <img src={avatarUrl} alt={user.name} className="h-full w-full object-cover" />
          ) : (
            initials
          )}
        </div>

        <div className="flex flex-1 flex-wrap items-center gap-3">
          <input ref={fileInput} type="file" accept="image/*" className="hidden" onChange={onFileChange} />
          <button type="button" onClick={pickFile} className="btn-secondary !px-4 !py-2 text-sm">
            <Camera size={15} className="mr-2" /> Choose photo
          </button>

          {data.avatar && (
            <button onClick={upload} disabled={processing} className="btn-primary !px-4 !py-2 text-sm">
              {processing ? `Uploading… ${progress?.percentage ?? 0}%` : 'Upload'}
            </button>
          )}

          {user.avatar_path && (
            <button
              type="button"
              onClick={removePhoto}
              disabled={deleteForm.processing}
              className="flex items-center gap-1.5 text-sm font-semibold text-rose-500 hover:text-rose-600"
            >
              <Trash2 size={15} /> Remove
            </button>
          )}
        </div>
      </div>

      {errors.avatar && <p className="mt-3 text-xs text-rose-500">{errors.avatar}</p>}
    </section>
  );
}
