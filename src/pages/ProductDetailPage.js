import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import QuantitySelector from '../components/common/QuantitySelector';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/formatCurrency';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { getProductById, addToCart } = useStore();
  const product = getProductById(id);
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setQuantity(1);
    setFeedback('');
  }, [id]);

  useEffect(() => {
    if (!feedback) {
      return undefined;
    }

    const timer = window.setTimeout(() => setFeedback(''), 2200);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  if (!product) {
    return (
      <div className="page-shell">
        <EmptyState
          title="Product not found"
          description="The product you&apos;re looking for is no longer available."
          action={
            <Link to="/products" className="button-primary">
              Back to products
            </Link>
          }
        />
      </div>
    );
  }

  const handleQuantityChange = (nextValue) => {
    const safeValue = Math.max(1, Math.min(product.stock || 1, Number(nextValue) || 1));
    setQuantity(safeValue);
  };

  const handleAddToCart = () => {
    const response = addToCart(product.id, quantity);
    setFeedback(response.message);
  };

  return (
    <div className="page-shell">
      <div className="mb-6 text-sm text-slate-500">
        <Link to="/products" className="font-medium text-brand-700">
          Products
        </Link>{' '}
        / {product.category}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <img
            src={product.image}
            alt={product.name}
            className="h-full min-h-[420px] w-full rounded-xl object-cover"
          />
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              {product.category}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {product.rating || 4.6} rating · {product.reviews || 180} reviews
            </p>

            <div className="mt-5 flex items-end gap-3">
              <p className="text-3xl font-extrabold text-ink-900">
                {formatCurrency(product.price)}
              </p>
              {product.originalPrice && product.originalPrice > product.price && (
                <p className="text-lg text-slate-400 line-through">
                  {formatCurrency(product.originalPrice)}
                </p>
              )}
            </div>

            <p className="mt-5 text-base leading-8 text-slate-600">
              {product.description}
            </p>

            <p
              className={[
                'mt-5 text-sm font-semibold',
                product.stock > 0 ? 'text-emerald-600' : 'text-rose-600',
              ].join(' ')}
            >
              {product.stock > 0
                ? `In stock · ${product.stock} left`
                : 'Currently unavailable'}
            </p>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="mb-3 text-sm font-semibold text-slate-700">Quantity</p>
                  <QuantitySelector
                    value={quantity}
                    max={product.stock > 0 ? product.stock : 1}
                    onChange={handleQuantityChange}
                  />
                </div>
                <button
                  type="button"
                  className="button-primary"
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                >
                  {product.stock > 0 ? 'Add to Cart' : 'Unavailable'}
                </button>
              </div>
              <p className="mt-4 min-h-5 text-sm font-medium text-slate-500">{feedback}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-700">Fast Delivery</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Free shipping on qualifying orders over $150.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-700">Easy Returns</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Hassle-free returns to keep shopping simple.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-700">Secure Checkout</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Review your cart and place your order in a few clicks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
