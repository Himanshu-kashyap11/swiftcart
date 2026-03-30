import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const navLinkClassName = ({ isActive }) =>
  [
    'rounded-lg px-3 py-2 text-sm font-semibold transition duration-200',
    isActive ? 'text-brand-700' : 'text-slate-600 hover:text-brand-700',
  ].join(' ');

const CartIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="9" cy="20" r="1" />
    <circle cx="18" cy="20" r="1" />
    <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 7H7" />
  </svg>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, cartCount, logout } = useStore();

  const dashboardPath = currentUser?.role === 'admin' ? '/admin' : '/user/dashboard';

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white shadow-sm">
      <div className="page-shell">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4">
          <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-lg font-extrabold text-white">
              S
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-ink-900">
                SwiftCart
              </p>
              <p className="text-xs text-slate-500">Everyday shopping, made simple</p>
            </div>
          </Link>

          <nav className="hidden items-center justify-center gap-2 md:flex">
            <NavLink to="/" end className={navLinkClassName}>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClassName}>
              Products
            </NavLink>
            {currentUser && (
              <NavLink to={dashboardPath} className={navLinkClassName}>
                {currentUser.role === 'admin' ? 'Admin' : 'Profile'}
              </NavLink>
            )}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/cart"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-brand-200 hover:text-brand-700"
              aria-label="Shopping cart"
            >
              <CartIcon />
              <span className="absolute -right-2 -top-2 rounded-full bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white">
                {cartCount}
              </span>
            </Link>

            {currentUser ? (
              <>
                <Link
                  to={dashboardPath}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:text-brand-700"
                >
                  {currentUser.name}
                </Link>
                <button type="button" className="button-secondary" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-semibold text-slate-700 transition hover:text-brand-700"
                >
                  Login
                </Link>
                <Link to="/signup" className="button-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="button-secondary justify-self-end px-4 py-2 md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
          >
            Menu
          </button>
        </div>

        {isMenuOpen && (
          <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:hidden">
            <div className="flex flex-col gap-2">
              <NavLink to="/" end className={navLinkClassName} onClick={closeMenu}>
                Home
              </NavLink>
              <NavLink to="/products" className={navLinkClassName} onClick={closeMenu}>
                Products
              </NavLink>
              <NavLink to="/cart" className={navLinkClassName} onClick={closeMenu}>
                Cart ({cartCount})
              </NavLink>
              {currentUser && (
                <NavLink
                  to={dashboardPath}
                  className={navLinkClassName}
                  onClick={closeMenu}
                >
                  {currentUser.role === 'admin' ? 'Admin' : 'Profile'}
                </NavLink>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4">
              {currentUser ? (
                <>
                  <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm">
                    <p className="font-semibold text-slate-800">{currentUser.name}</p>
                    <p className="text-slate-500">
                      {currentUser.role === 'admin' ? 'Admin account' : 'My account'}
                    </p>
                  </div>
                  <button type="button" className="button-secondary w-full" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="button-primary w-full" onClick={closeMenu}>
                    Login
                  </Link>
                  <Link to="/signup" className="button-secondary w-full" onClick={closeMenu}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
