import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';

export default function DeleteAccountForm() {
  const [confirmingDeletion, setConfirmingDeletion] = useState(false);
  const passwordInput = useRef(null);

  const { data, setData, delete: destroy, processing, errors, reset, clearErrors } = useForm({
    password: '',
  });

  const confirmDeletion = () => setConfirmingDeletion(true);

  const closeModal = () => {
    setConfirmingDeletion(false);
    clearErrors();
    reset();
  };

  const submit = (e) => {
    e.preventDefault();

    destroy(route('profile.destroy'), {
      preserveScroll: true,
      onSuccess: () => closeModal(),
      onError: () => passwordInput.current?.focus(),
    });
  };

  return (
    <section className="surface-card border border-rose-500/20 p-7">
      <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Delete account</h2>
      <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">
        Once your account is deleted, all of its bookings, memories, and data will be permanently removed. Please
        download anything you want to keep first.
      </p>

      <button type="button" onClick={confirmDeletion} className="btn-secondary mt-5 !border-rose-500/30 !text-rose-500 hover:!bg-rose-500/5">
        <AlertTriangle size={15} className="mr-2" /> Delete account
      </button>

      {confirmingDeletion && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy-900/40 px-4">
          <div className="surface-card w-full max-w-md p-7">
            <h3 className="font-display text-lg font-semibold text-navy-900 dark:text-lavender-50">Are you sure?</h3>
            <p className="mt-1 text-sm text-navy-900/60 dark:text-lavender-50/60">
              This cannot be undone. Enter your password to confirm you want to permanently delete your account.
            </p>

            <form onSubmit={submit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">Password</label>
                <input
                  ref={passwordInput}
                  type="password"
                  className="input-field"
                  value={data.password}
                  onChange={(e) => setData('password', e.target.value)}
                  autoFocus
                />
                {errors.password && <p className="mt-1 text-xs text-rose-500">{errors.password}</p>}
              </div>

              <div className="flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="btn-secondary !px-5 !py-2.5">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={processing}
                  className="inline-flex items-center justify-center rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-600 disabled:opacity-50"
                >
                  Delete account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
