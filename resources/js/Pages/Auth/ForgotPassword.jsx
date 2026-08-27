import { Head, useForm } from '@inertiajs/react';
import AuthCardLayout from './AuthCardLayout';

export default function ForgotPassword({ status }) {
  const { data, setData, post, processing, errors } = useForm({ email: '' });

  const submit = (e) => {
    e.preventDefault();
    post(route('password.email'));
  };

  return (
    <AuthCardLayout title="Forgot password">
      <Head title="Forgot Password" />

      <p className="mt-2 text-sm text-navy-900/60 dark:text-lavender-50/60">
        Enter your email and we'll send you a link to reset your password.
      </p>

      {status && <p className="mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">{status}</p>}

      <form onSubmit={submit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">
            Email
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => setData('email', e.target.value)}
            placeholder="bob.smith@gmail.com"
            className="input-field"
            autoFocus
          />
          {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
        </div>

        <button type="submit" disabled={processing} className="btn-primary w-full !py-3.5">
          Email password reset link
        </button>
      </form>
    </AuthCardLayout>
  );
}
