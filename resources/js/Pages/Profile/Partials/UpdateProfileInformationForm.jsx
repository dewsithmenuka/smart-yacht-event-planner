import { Link, useForm, usePage } from '@inertiajs/react';

export default function UpdateProfileInformationForm({ mustVerifyEmail, status }) {
  const { auth } = usePage().props;
  const user = auth.user;

  const { data, setData, patch, processing, errors, recentlySuccessful } = useForm({
    name: user.name,
    email: user.email,
    phone: user.phone ?? '',
  });

  const submit = (e) => {
    e.preventDefault();
    patch(route('profile.update'), { preserveScroll: true });
  };

  return (
    <section className="surface-card p-7">
      <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Profile information</h2>
      <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Update your name, email address, and phone number.</p>

      <form onSubmit={submit} className="mt-5 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Name</label>
          <input className="input-field" value={data.name} onChange={(e) => setData('name', e.target.value)} />
          {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Email</label>
          <input type="email" className="input-field" value={data.email} onChange={(e) => setData('email', e.target.value)} />
          {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}

          {mustVerifyEmail && user.email_verified_at === null && (
            <p className="mt-2 text-xs text-navy-900/60 dark:text-lavender-50/60">
              Your email address is unverified.{' '}
              <Link href={route('verification.send')} method="post" as="button" className="font-semibold text-indigo-600 dark:text-indigo-300 hover:text-indigo-700">
                Resend verification email
              </Link>
            </p>
          )}

          {status === 'verification-link-sent' && (
            <p className="mt-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">A new verification link was sent.</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Phone</label>
          <input className="input-field" value={data.phone} onChange={(e) => setData('phone', e.target.value)} placeholder="+1 555 010 1234" />
          {errors.phone && <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>}
        </div>

        <div className="flex items-center gap-3">
          <button disabled={processing} className="btn-primary">Save changes</button>
          {recentlySuccessful && <p className="text-sm text-navy-900/50 dark:text-lavender-50/50">Saved.</p>}
        </div>
      </form>
    </section>
  );
}
