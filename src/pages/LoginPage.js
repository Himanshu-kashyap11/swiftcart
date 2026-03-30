import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import FormField from '../components/forms/FormField';
import { useStore } from '../context/StoreContext';
import { demoAccounts } from '../data/mockUsers';
import { validateLogin } from '../utils/validation';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, currentUser } = useStore();
  const [values, setValues] = useState({
    email: '',
    password: '',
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
    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const authenticatedUser = await login(values);
      const nextPath =
        authenticatedUser.role === 'admin' ? '/admin' : location.state?.from || '/user/dashboard';

      navigate(nextPath, { replace: true });
    } catch (error) {
      setSubmitError(error.message || 'Unable to sign in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const applyDemoAccount = (account) => {
    setValues({
      email: account.email,
      password: account.password,
    });
    setErrors({});
    setSubmitError('');
  };

  return (
    <div className="page-shell">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="section-card overflow-hidden bg-brand-600 p-8 text-white sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-100">
            Welcome back
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight">
            Sign in to checkout faster and track your orders
          </h1>
          <p className="mt-5 max-w-lg text-base leading-8 text-brand-50/90">
            Use a customer account to continue shopping, or sign in as admin to manage
            the catalog and review incoming orders.
          </p>

          <div className="mt-8 space-y-4">
            {demoAccounts.map((account) => (
              <button
                key={account.role}
                type="button"
                onClick={() => applyDemoAccount(account)}
                className="w-full rounded-2xl bg-white/10 p-5 text-left transition hover:bg-white/15"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-100">
                  {account.role}
                </p>
                <p className="mt-3 font-semibold">{account.email}</p>
                <p className="text-sm text-brand-50/80">{account.password}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="section-card p-8 sm:p-10">
          <p className="chip">Login</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900">
            Access your SwiftCart account
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Enter your email and password to continue to your cart, profile, or admin area.
          </p>

          {location.state?.message && (
            <p className="mt-6 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">
              {location.state.message}
            </p>
          )}
          {submitError && (
            <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {submitError}
            </p>
          )}

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <FormField
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="you@example.com"
            />
            <FormField
              label="Password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="Enter your password"
            />

            <button type="submit" className="button-primary w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            Need an account?{' '}
            <Link to="/signup" className="font-semibold text-brand-700">
              Create one here
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
};

export default LoginPage;
