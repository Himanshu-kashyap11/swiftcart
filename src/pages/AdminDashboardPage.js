import { useState } from 'react';
import OrderStatusBadge from '../components/common/OrderStatusBadge';
import PageHeader from '../components/common/PageHeader';
import ProductForm from '../components/forms/ProductForm';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/formatCurrency';

const AdminDashboardPage = () => {
  const { currentUser, products, orders, saveProduct, deleteProduct } = useStore();
  const [editingProduct, setEditingProduct] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  const totalInventory = products.reduce((sum, product) => sum + product.stock, 0);
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  const statItems = [
    { label: 'Products', value: products.length },
    { label: 'Inventory units', value: totalInventory },
    { label: 'Orders', value: orders.length },
    { label: 'Revenue', value: formatCurrency(totalRevenue) },
  ];

  const handleSaveProduct = async (values, productId) => {
    setError('');
    setFeedback('');

    try {
      const savedProduct = await saveProduct(values, productId);
      setFeedback(
        productId
          ? `${savedProduct.name} was updated successfully.`
          : `${savedProduct.name} was added to the catalog.`
      );
      setEditingProduct(null);
    } catch (saveError) {
      setError(saveError.message || 'Product could not be saved.');
    }
  };

  const handleDeleteProduct = (productId, productName) => {
    const shouldDelete = window.confirm(
      `Delete ${productName}? This also removes it from the current cart state.`
    );

    if (!shouldDelete) {
      return;
    }

    deleteProduct(productId);
    setFeedback(`${productName} was removed from the catalog.`);
    setError('');

    if (editingProduct?.id === productId) {
      setEditingProduct(null);
    }
  };

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Admin Dashboard"
        title={`Manage the storefront, ${currentUser?.name}.`}
        description="This simulated admin panel handles local product CRUD and displays all customer orders while keeping the data layer isolated behind mock services."
      />

      <section className="page-shell space-y-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {statItems.map((item) => (
            <div key={item.label} className="section-card p-6">
              <p className="text-3xl font-extrabold tracking-tight text-ink-900">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>

        {(feedback || error) && (
          <div
            className={[
              'rounded-[28px] px-5 py-4 text-sm font-medium',
              error ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700',
            ].join(' ')}
          >
            {error || feedback}
          </div>
        )}

        <div className="grid gap-8 xl:grid-cols-[0.7fr_1.3fr]">
          <div className="section-card p-7">
            <ProductForm
              editingProduct={editingProduct}
              onSubmit={handleSaveProduct}
              onCancel={() => setEditingProduct(null)}
            />
          </div>

          <div className="section-card p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="chip">Catalog Manager</p>
                <h2 className="mt-4 text-2xl font-bold text-ink-900">
                  Edit your local product catalog
                </h2>
              </div>
              {editingProduct && (
                <button
                  type="button"
                  className="button-secondary"
                  onClick={() => setEditingProduct(null)}
                >
                  Clear edit mode
                </button>
              )}
            </div>

            <div className="mt-6 space-y-4">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="grid gap-4 rounded-[28px] border border-slate-200 bg-white p-4 lg:grid-cols-[120px_1fr_auto]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-28 w-full rounded-[20px] object-cover"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-ink-900">{product.name}</h3>
                      <span className="chip">{product.category}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {product.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-slate-500">
                      <span>{formatCurrency(product.price)}</span>
                      <span>{product.stock} in stock</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 lg:w-32">
                    <button
                      type="button"
                      className="button-secondary"
                      onClick={() => setEditingProduct(product)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="rounded-full bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
                      onClick={() => handleDeleteProduct(product.id, product.name)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="section-card p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="chip">All Orders</p>
              <h2 className="mt-4 text-2xl font-bold text-ink-900">
                Storewide order activity
              </h2>
            </div>
          </div>

          {orders.length === 0 ? (
            <p className="mt-6 rounded-[24px] bg-slate-50 px-5 py-4 text-sm text-slate-600">
              No customer orders have been placed yet. Complete checkout from a customer
              account to see orders appear here.
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-[28px] border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-bold text-ink-900">{order.id}</h3>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      <p className="mt-2 text-sm text-slate-500">
                        {order.customerName} • {order.customerEmail}
                      </p>
                    </div>
                    <p className="text-xl font-extrabold text-ink-900">
                      {formatCurrency(order.total)}
                    </p>
                  </div>

                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {order.items.map((item) => (
                      <div
                        key={`${order.id}-${item.productId}`}
                        className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700"
                      >
                        <p className="font-semibold text-slate-900">{item.name}</p>
                        <p className="mt-1">
                          {item.quantity} x {formatCurrency(item.price)}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardPage;
