import { Link, useLocation } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import OrderStatusBadge from '../components/common/OrderStatusBadge';
import PageHeader from '../components/common/PageHeader';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/formatCurrency';

const UserDashboardPage = () => {
  const location = useLocation();
  const { currentUser, userOrders, cartCount } = useStore();

  const statItems = [
    { label: 'Orders placed', value: userOrders.length },
    { label: 'Cart items', value: cartCount },
    { label: 'Account type', value: 'Customer' },
  ];

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Customer Dashboard"
        title={`Welcome back, ${currentUser?.name}.`}
        description="Track your recent orders, review your account details, and jump back into the catalog whenever you're ready."
        actions={
          <Link to="/products" className="button-primary">
            Shop more products
          </Link>
        }
      />

      <section className="page-shell">
        {location.state?.orderId && (
          <div className="mb-6 rounded-[28px] bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700">
            Order {location.state.orderId} was placed successfully.
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="section-card p-7">
            <p className="chip">Profile</p>
            <h2 className="mt-4 text-2xl font-bold text-ink-900">Account snapshot</h2>
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="font-semibold text-slate-500">Name</p>
                <p className="mt-2 text-base font-bold text-ink-900">{currentUser?.name}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="font-semibold text-slate-500">Email</p>
                <p className="mt-2 text-base font-bold text-ink-900">{currentUser?.email}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="font-semibold text-slate-500">Member benefits</p>
                <p className="mt-2 leading-6">
                  Review your latest purchases, revisit favorites, and keep shopping
                  from one convenient account page.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {statItems.map((item) => (
                <div key={item.label} className="section-card p-6">
                  <p className="text-3xl font-extrabold tracking-tight text-ink-900">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="section-card p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="chip">Order History</p>
                  <h2 className="mt-4 text-2xl font-bold text-ink-900">
                    Your recent orders
                  </h2>
                </div>
                <Link to="/products" className="button-secondary">
                  Browse catalog
                </Link>
              </div>

              {userOrders.length === 0 ? (
                <div className="mt-6">
                  <EmptyState
                    title="No orders yet"
                    description="Your latest purchases will appear here after checkout."
                    action={
                      <Link to="/products" className="button-primary">
                        Start shopping
                      </Link>
                    }
                  />
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  {userOrders.map((order) => (
                    <article
                      key={order.id}
                      className="rounded-[28px] border border-slate-200 bg-white p-6"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="text-xl font-bold text-ink-900">{order.id}</h3>
                            <OrderStatusBadge status={order.status} />
                          </div>
                          <p className="mt-2 text-sm text-slate-500">
                            Placed on{' '}
                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                        <p className="text-xl font-extrabold text-ink-900">
                          {formatCurrency(order.total)}
                        </p>
                      </div>

                      <div className="mt-5 space-y-3">
                        {order.items.map((item) => (
                          <div
                            key={`${order.id}-${item.productId}`}
                            className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm"
                          >
                            <div>
                              <p className="font-semibold text-slate-800">{item.name}</p>
                              <p className="text-slate-500">
                                {item.quantity} x {formatCurrency(item.price)}
                              </p>
                            </div>
                            <p className="font-semibold text-slate-800">
                              {formatCurrency(item.price * item.quantity)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UserDashboardPage;
