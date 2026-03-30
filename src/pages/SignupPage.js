import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import FormField from '../components/forms/FormField';
import { useStore } from '../context/StoreContext';
import { validateSignup } from '../utils/validation';

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup, currentUser } = useStore();
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (currentUser) {
    return (
      <Navigate
        to={currentUser.role === 'admin' ? '/admin' : '/user/dashboard'}
        replace
      />
    );
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateSignup(values);
    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await signup(values);
      navigate('/user/dashboard', { replace: true });
    } catch (error) {
      setSubmitError(error.message || 'Unable to create your account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
        <section className="section-card p-8 sm:p-10">
          <p className="chip">Signup</p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900">
            Create your SwiftCart account
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Save your details, track your orders, and check out faster on your next visit.
          </p>

          {submitError && (
            <p className="mt-6 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {submitError}
            </p>
          )}

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <FormField
              label="Full name"
              name="name"
              value={values.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Jordan Lee"
            />
            <FormField
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="you@example.com"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Password"
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                error={errors.password}
                placeholder="At least 6 characters"
              />
              <FormField
                label="Confirm password"
                name="confirmPassword"
                type="password"
                value={values.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                placeholder="Repeat your password"
              />
            </div>

            <button type="submit" className="button-primary w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-700">
              Sign in instead
            </Link>
            .
          </p>
        </section>

        <section className="section-card overflow-hidden bg-sky-50 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
            Why shoppers create an account
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-ink-900">
            Everything you need for a smoother shopping experience
          </h2>
          <div className="mt-8 space-y-4">
            {[
              'Review your past orders in one place after checkout.',
              'Move from product pages to checkout without extra steps.',
              'Keep shopping with quick access to your account and order updates.',
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SignupPage;
