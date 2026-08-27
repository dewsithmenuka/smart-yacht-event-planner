import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import AvatarUpload from './Partials/AvatarUpload';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import DeleteAccountForm from './Partials/DeleteAccountForm';

export default function Edit({ mustVerifyEmail, status }) {
  return (
    <AppLayout>
      <Head title="My Profile" />

      <div className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="font-display text-3xl font-semibold text-navy-900 dark:text-lavender-50">My profile</h1>
        <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">Manage your account details, security, and photo.</p>

        <div className="mt-8 space-y-6">
          <AvatarUpload />
          <UpdateProfileInformationForm mustVerifyEmail={mustVerifyEmail} status={status} />
          <UpdatePasswordForm />
          <DeleteAccountForm />
        </div>
      </div>
    </AppLayout>
  );
}
