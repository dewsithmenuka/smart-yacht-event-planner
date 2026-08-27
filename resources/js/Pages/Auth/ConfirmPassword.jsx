import { Head, useForm } from '@inertiajs/react';
import AuthCardLayout from './AuthCardLayout';

export default function ConfirmPassword() {
  const { data, setData, post, processing, errors } = useForm({ password: '' });

  const submit = (e) => {
    e.preventDefault();
    post(route('password.confirm'));
  };

  return (
    <AuthCardLayout title="Confirm password">
      <Head title="Confirm Password" />

      <p className="mt-2 text-sm text-navy-900/60 dark:text-lavender-50/60">
        This is a secure area of the application. Please confirm your password before continuing.
      </p>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
            Password
          </label>
          <input
            type="password"
            value={data.password}
            onChange={(e) => setData('password', e.target.value)}
            placeholder="••••••••••"
            className="input-field"
            autoFocus
          />
          {errors.password && <p className="mt-1 text-xs text-rose-500">{errors.password}</p>}
        </div>

        <button type="submit" disabled={processing} className="btn-primary w-full !py-3.5">
          Confirm
        </button>
      </form>
    </AuthCardLayout>
  );
}
