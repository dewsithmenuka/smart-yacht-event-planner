import { Head, Link, useForm } from '@inertiajs/react';
import AuthCardLayout from './AuthCardLayout';

export default function VerifyEmail({ status }) {
  const { post, processing } = useForm({});

  const submit = (e) => {
    e.preventDefault();
    post(route('verification.send'));
  };

  return (
    <AuthCardLayout title="Verify your email">
      <Head title="Email Verification" />

      <p className="mt-2 text-sm text-navy-900/60 dark:text-lavender-50/60">
        Thanks for signing up! Before getting started, please verify your email address by
        clicking the link we just emailed you. Didn't receive it? We'll gladly send another.
      </p>

      {status === 'verification-link-sent' && (
        <p className="mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">
          A new verification link has been sent to your email address.
        </p>
      )}

      <form onSubmit={submit} className="mt-6 flex items-center justify-between gap-4">
        <button type="submit" disabled={processing} className="btn-primary">
          Resend verification email
        </button>

        <Link href={route('logout')} method="post" as="button" className="text-sm font-semibold text-navy-900/50 dark:text-lavender-50/50 hover:text-navy-900">
          Log out
        </Link>
      </form>
    </AuthCardLayout>
  );
}
