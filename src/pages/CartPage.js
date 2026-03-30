import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import PageHeader from '../components/common/PageHeader';
import QuantitySelector from '../components/common/QuantitySelector';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/formatCurrency';

const CartPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    cartItems,
    cartSubtotal,
    cartShipping,
    cartTotal,
    cartHasIssues,
    currentUser,
    updateCartQuantity,
    removeFromCart,
    checkout,
  } = useStore();
  const [checkoutError, setCheckoutError] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    setCheckoutError('');

    if (!currentUser) {
      navigate('/login', {
        state: {
          from: location.pathname,
          message: 'Please sign in to continue to checkout.',
        },
      });
      return;
    }

    if (currentUser.role !== 'user') {
      setCheckoutError('Admin accounts cannot place orders. Use a customer account.');
      return;
    }

    setIsCheckingOut(true);

    try {
      const createdOrder = await checkout();
      navigate('/user/dashboard', {
        state: {
          orderId: createdOrder.id,
        },
      });
    } catch (error) {
      setCheckoutError(error.message || 'Checkout could not be completed.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="space-y-8">
        <PageHeader
          eyebrow="Your Cart"
          title="Your shopping bag is empty"
          description="Add something you love and come back here to review your order."
        />
        <section className="page-shell">
          <EmptyState
            title="Start shopping"
            description="Explore top deals, trending styles, and customer favorites across the store."
            action={
              <Link to="/products" className="button-primary">
                Browse products
              </Link>
            }
          />
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Shopping Cart"
        title="Review your items before checkout"
        description="Check quantities, remove anything you no longer want, and proceed when you&apos;re ready."
      />

      <section className="page-shell">
        <div className="grid gap-8 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-5">
            {cartItems.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-36 w-full rounded-xl object-cover sm:w-40"
                  />

                  <div className="flex-1">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                          {item.category}
                        </p>
                        <h2 className="mt-2 text-xl font-bold text-ink-900">{item.name}</h2>
                        <p className="mt-2 text-sm text-slate-500">
                          {formatCurrency(item.price)} each
                        </p>
                      </div>
                      <p className="text-lg font-extrabold text-ink-900">
                        {formatCurrency(item.lineTotal)}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="mb-3 text-sm font-semibold text-slate-700">
                          Quantity
                        </p>
                        <QuantitySelector
                          value={item.quantity}
                          max={item.stock > 0 ? item.stock : 1}
                          onChange={(nextValue) =>
                            updateCartQuantity(item.id, nextValue)
                          }
                        />
                      </div>
                      <button
                        type="button"
                        className="text-sm font-semibold text-rose-600 transition hover:text-rose-700"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>

                    {item.stock === 0 && (
                      <p className="mt-4 text-sm font-medium text-rose-600">
                        This item is out of stock and needs to be removed before checkout.
                      </p>
                    )}
                    {item.exceedsStock && item.stock > 0 && (
                      <p className="mt-4 text-sm font-medium text-rose-600">
                        Quantity exceeds available stock. Reduce it to {item.stock} to continue.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Order Summary
            </p>
            <h2 className="mt-3 text-2xl font-bold text-ink-900">Estimated total</h2>

            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">
                  {formatCurrency(cartSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-slate-900">
                  {cartShipping === 0 ? 'Free' : formatCurrency(cartShipping)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-base">
                <span className="font-semibold text-slate-900">Total</span>
                <span className="text-xl font-extrabold text-ink-900">
                  {formatCurrency(cartTotal)}
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5 text-sm leading-6 text-slate-600">
              {currentUser ? (
                <p>
                  Signed in as <span className="font-semibold">{currentUser.name}</span>.{' '}
                  {currentUser.role === 'admin'
                    ? 'Switch to a customer account to place your order.'
                    : 'Your order will appear in your account right after checkout.'}
                </p>
              ) : (
                <p>Sign in to save your order and continue to checkout.</p>
              )}
            </div>

            {checkoutError && (
              <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {checkoutError}
              </p>
            )}
            {cartHasIssues && (
              <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700">
                Resolve stock issues in your cart before checking out.
              </p>
            )}

            <button
              type="button"
              className="button-primary mt-6 w-full"
              onClick={handleCheckout}
              disabled={isCheckingOut || cartHasIssues}
            >
              {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
            </button>
            <Link to="/products" className="button-secondary mt-3 w-full">
              Continue Shopping
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default CartPage;
