import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import Footer from './Footer';
import Navbar from './Navbar';

const AppLayout = () => {
  const location = useLocation();
  const { isBootstrapping, bootstrapError } = useStore();

  useEffect(() => {
    if (/jsdom/i.test(window.navigator.userAgent)) {
      return;
    }

    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  if (isBootstrapping) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="section-card w-full max-w-lg p-10 text-center">
          <div className="mx-auto mb-6 h-14 w-14 animate-pulse rounded-full bg-brand-100" />
          <p className="chip mb-4">SwiftCart</p>
          <h1 className="text-3xl font-extrabold text-ink-900">Loading today&apos;s picks</h1>
          <p className="mt-4 text-sm text-slate-600">
            Your products, cart, and shopping session are getting ready.
          </p>
        </div>
      </div>
    );
  }

  if (bootstrapError) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="section-card w-full max-w-lg p-10 text-center">
          <p className="chip mb-4 bg-rose-50 text-rose-700">Load Error</p>
          <h1 className="text-3xl font-extrabold text-ink-900">
            The storefront could not be initialized
          </h1>
          <p className="mt-4 text-sm text-slate-600">{bootstrapError}</p>
          <p className="mt-2 text-sm text-slate-500">
            Refresh the page to retry the local app bootstrap.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pb-16 pt-4 sm:pt-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
