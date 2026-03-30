import { Link } from 'react-router-dom';
import ProductCard from '../components/common/ProductCard';
import { useStore } from '../context/StoreContext';

const HomePage = () => {
  const { categories, products } = useStore();

  const topDeals = products.slice(0, 4);
  const bestSellers = products.slice(4, 8);

  return (
    <div className="space-y-8">
      <section className="page-shell">
        <div className="rounded-2xl bg-brand-600 px-6 py-5 text-white sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-100">
                Limited-Time Offers
              </p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Top Deals for Every Day
              </h1>
              <p className="mt-2 text-sm text-brand-50/90 sm:text-base">
                Fresh picks across fashion, home, electronics, and accessories with
                prices worth checking today.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
            >
              Shop All Products
            </Link>
          </div>
        </div>
      </section>

      <section className="page-shell">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Shop by Category
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-900">
              Start with what you need most
            </h2>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto pb-2">
          <div className="flex min-w-max gap-3">
            {categories.map((category) => (
              <Link
                key={category}
                to="/products"
                state={{ category }}
                className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:bg-white hover:text-brand-700"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Featured Products
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
              Today&apos;s top deals
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Popular picks customers keep coming back for.
            </p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-brand-700">
            View all deals
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {topDeals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="page-shell">
        <div className="rounded-2xl bg-slate-50 px-6 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                Best Sellers
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
                Customer favorites
              </h2>
            </div>
            <Link to="/products" className="button-secondary">
              Browse catalog
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
