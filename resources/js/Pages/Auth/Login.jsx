import { Head, Link, useForm } from '@inertiajs/react';
import AuthCardLayout from './AuthCardLayout';

export default function Login({ status, canResetPassword }) {
  const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('login'));
  };

  return (
    <AuthCardLayout title="Login">
      <Head title="Log in" />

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
          />
          {errors.password && <p className="mt-1 text-xs text-rose-500">{errors.password}</p>}
        </div>

        {canResetPassword && (
          <div className="text-right">
            <Link href={route('password.request')} className="text-xs font-semibold text-indigo-600 dark:text-indigo-300 hover:text-indigo-700">
              Forgot password?
            </Link>
          </div>
        )}

        <button type="submit" disabled={processing} className="btn-primary w-full !py-3.5">
          Log in
        </button>
      </form>

      <SocialDivider label="Or Login with" />

      <p className="mt-6 text-center text-sm text-navy-900/60 dark:text-lavender-50/60">
        Already haven't an account?{' '}
        <Link href={route('register')} className="font-semibold text-indigo-600 dark:text-indigo-300 hover:text-indigo-700">
          Sign up
        </Link>
      </p>
    </AuthCardLayout>
  );
}

export function SocialDivider({ label }) {
  return (
    <div className="mt-6">
      <div className="relative text-center">
        <span className="relative bg-white dark:bg-navy-800 px-3 text-xs font-medium text-navy-900/40 dark:text-lavender-50/40">{label}</span>
        <div className="absolute inset-x-0 top-1/2 -z-10 h-px bg-navy-900/10" />
      </div>
      <div className="mt-4 flex justify-center gap-3">
        {['Google', 'Apple', 'Facebook'].map((provider) => (
          <button
            key={provider}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-900/10 dark:border-white/10 bg-white dark:bg-navy-800 text-xs font-semibold text-navy-900/70 dark:text-lavender-50/70 transition hover:bg-lavender-50"
            title={`Continue with ${provider}`}
          >
            {provider[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
