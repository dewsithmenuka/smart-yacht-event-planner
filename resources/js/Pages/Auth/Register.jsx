import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AuthCardLayout from './AuthCardLayout';
import { SocialDivider } from './Login';

export default function Register() {
  const [step, setStep] = useState(1);
  const { data, setData, post, processing, errors } = useForm({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    password_confirmation: '',
    terms: false,
  });

  const goToStep2 = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const submit = (e) => {
    e.preventDefault();
    post(route('register'), {
      transform: (formData) => ({
        ...formData,
        // The backend's "lowercase" validation rule rejects (not converts)
        // any email with uppercase letters — normalize it here so a
        // capitalized email (common on mobile keyboards) never silently
        // fails validation.
        email: formData.email.trim().toLowerCase(),
      }),
      // If the server rejects a step-1 field (e.g. "email already taken"),
      // jump back to step 1 — otherwise the error lands on a field that
      // isn't rendered on step 2 and the failure is invisible to the user.
      onError: (formErrors) => {
        if (formErrors.first_name || formErrors.last_name || formErrors.email) {
          setStep(1);
        }
      },
    });
  };

  return (
    <AuthCardLayout title="Sign Up">
      <Head title="Sign up" />

      {/* step indicator */}
      <div className="mt-3 flex gap-1.5">
        <span className={`h-1 flex-1 rounded-full ${step >= 1 ? 'bg-indigo-600' : 'bg-navy-900/10 dark:bg-white/10'}`} />
        <span className={`h-1 flex-1 rounded-full ${step >= 2 ? 'bg-indigo-600' : 'bg-navy-900/10 dark:bg-white/10'}`} />
      </div>

      {step === 1 ? (
        <form onSubmit={goToStep2} className="mt-6 space-y-4">
          <Field label="First name" value={data.first_name} onChange={(v) => setData('first_name', v)} placeholder="Bob" error={errors.first_name} />
          <Field label="Last name" value={data.last_name} onChange={(v) => setData('last_name', v)} placeholder="Smith" error={errors.last_name} />
          <Field
            label="Email"
            type="email"
            value={data.email}
            onChange={(v) => setData('email', v)}
            placeholder="bob.smith@gmail.com"
            error={errors.email}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
          />

          <button type="submit" className="btn-primary w-full !py-3.5">Sign up</button>

          <SocialDivider label="Or Sign up with" />
        </form>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4">
          <Field label="Create password" type="password" value={data.password} onChange={(v) => setData('password', v)} placeholder="••••••••••" error={errors.password} />
          <Field label="Confirm password" type="password" value={data.password_confirmation} onChange={(v) => setData('password_confirmation', v)} placeholder="••••••••••" error={errors.password_confirmation} />

          <label className="flex items-start gap-2 text-sm text-navy-900/70 dark:text-lavender-50/70">
            <input
              type="checkbox"
              checked={data.terms}
              onChange={(e) => setData('terms', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-navy-900/20 dark:border-white/20 text-indigo-600 dark:text-indigo-300 focus:ring-indigo-600"
            />
            I accept <a href="#" className="font-semibold text-indigo-600 dark:text-indigo-300">Terms & Conditions</a>
          </label>

          <button type="submit" disabled={processing || !data.terms} className="btn-primary w-full !py-3.5">
            Sign up
          </button>

          <button type="button" onClick={() => setStep(1)} className="w-full text-center text-xs font-semibold text-navy-900/40 dark:text-lavender-50/40 hover:text-navy-900">
            ← Back
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-navy-900/60 dark:text-lavender-50/60">
        Already have an account?{' '}
        <Link href={route('login')} className="font-semibold text-indigo-600 dark:text-indigo-300 hover:text-indigo-700">
          Log in
        </Link>
      </p>
    </AuthCardLayout>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text', error, ...rest }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50 dark:text-lavender-50/50">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field"
        required
        {...rest}
      />
      {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
    </div>
  );
}