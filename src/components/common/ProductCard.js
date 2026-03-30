import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatCurrency';

const ProductCard = ({ product }) => {
  const { addToCart } = useStore();
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!feedback) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setFeedback('');
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [feedback]);

  const handleAddToCart = () => {
    const response = addToCart(product.id, 1);
    setFeedback(response.message);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition duration-300 hover:scale-[1.02] hover:shadow-lg">
      <Link to={`/products/${product.id}`} className="relative overflow-hidden">
        <div className="absolute left-4 top-4 z-10">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
            {product.tag || product.category}
          </span>
        </div>
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          {product.category}
        </p>

        <Link to={`/products/${product.id}`} className="mt-2">
          <h3 className="text-lg font-bold tracking-tight text-ink-900 transition hover:text-brand-700">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 text-sm text-slate-500">
          {product.rating || 4.6} rating · {product.reviews || 180} reviews
        </p>
        <p className="mt-3 min-h-[60px] overflow-hidden text-sm leading-6 text-slate-600">
          {product.description}
        </p>

        <div className="mt-5">
          <div className="flex items-end gap-2">
            <span className="text-2xl font-extrabold text-ink-900">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-slate-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>
          <p
            className={[
              'mt-2 text-sm font-medium',
              product.stock > 0 ? 'text-emerald-600' : 'text-rose-600',
            ].join(' ')}
          >
            {product.stock > 0 ? 'In stock' : 'Out of stock'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className="button-primary mt-5 w-full"
        >
          {product.stock > 0 ? 'Add to Cart' : 'Unavailable'}
        </button>

        <Link
          to={`/products/${product.id}`}
          className="mt-3 text-center text-sm font-semibold text-brand-700 transition hover:text-brand-800"
        >
          View details
        </Link>
        <p className="mt-2 min-h-5 text-center text-xs font-medium text-slate-500">
          {feedback}
        </p>
      </div>
    </article>
  );
};

export default ProductCard;
