import { useForm } from '@inertiajs/react';
import { useRef } from 'react';

export default function UpdatePasswordForm() {
  const currentPasswordInput = useRef(null);
  const passwordInput = useRef(null);

  const { data, setData, put, errors, processing, recentlySuccessful, reset } = useForm({
    current_password: '',
    password: '',
    password_confirmation: '',
  });

  const submit = (e) => {
    e.preventDefault();

    put(route('profile.password.update'), {
      preserveScroll: true,
      onSuccess: () => reset(),
      onError: (err) => {
        if (err.password) {
          reset('password', 'password_confirmation');
          passwordInput.current?.focus();
        }
        if (err.current_password) {
          reset('current_password');
          currentPasswordInput.current?.focus();
        }
      },
    });
  };

  return (
    <section className="surface-card p-7">
      <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Change password</h2>
      <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Use a long, random password to keep your account secure.</p>

      <form onSubmit={submit} className="mt-5 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Current password</label>
          <input
            ref={currentPasswordInput}
            type="password"
            className="input-field"
            value={data.current_password}
            onChange={(e) => setData('current_password', e.target.value)}
            autoComplete="current-password"
          />
          {errors.current_password && <p className="mt-1 text-xs text-rose-500">{errors.current_password}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">New password</label>
          <input
            ref={passwordInput}
            type="password"
            className="input-field"
            value={data.password}
            onChange={(e) => setData('password', e.target.value)}
            autoComplete="new-password"
          />
          {errors.password && <p className="mt-1 text-xs text-rose-500">{errors.password}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Confirm new password</label>
          <input
            type="password"
            className="input-field"
            value={data.password_confirmation}
            onChange={(e) => setData('password_confirmation', e.target.value)}
            autoComplete="new-password"
          />
          {errors.password_confirmation && <p className="mt-1 text-xs text-rose-500">{errors.password_confirmation}</p>}
        </div>

        <div className="flex items-center gap-3">
          <button disabled={processing} className="btn-primary">Update password</button>
          {recentlySuccessful && <p className="text-sm text-navy-900/50 dark:text-lavender-50/50">Saved.</p>}
        </div>
      </form>
    </section>
  );
}
