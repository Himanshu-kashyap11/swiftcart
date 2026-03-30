import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import PageHeader from '../components/common/PageHeader';
import ProductCard from '../components/common/ProductCard';
import { useStore } from '../context/StoreContext';

const ProductsPage = () => {
  const location = useLocation();
  const { products, categories } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    if (location.state?.category) {
      setActiveCategory(location.state.category);
    }
  }, [location.state]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = [product.name, product.description, product.category]
      .join(' ')
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Shop"
        title="Find your next favorite product"
        description="Browse trending picks, best-selling styles, and everyday essentials across every category."
      />

      <section className="page-shell">
        <div className="rounded-2xl bg-slate-50 p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <label htmlFor="product-search" className="input-label">
                Search products
              </label>
              <input
                id="product-search"
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search for headphones, sneakers, laptops, and more"
                className="input-field"
              />
            </div>
            <div>
              <p className="input-label">Categories</p>
              <div className="flex flex-wrap gap-3">
                {['All', ...categories].map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={[
                      'rounded-full px-4 py-2 text-sm font-semibold transition duration-200',
                      activeCategory === category
                        ? 'bg-brand-600 text-white'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:text-brand-700',
                    ].join(' ')}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell">
        {filteredProducts.length === 0 ? (
          <EmptyState
            title="No products match your search"
            description="Try another keyword or switch categories to keep exploring the catalog."
          />
        ) : (
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Showing {filteredProducts.length} product
                {filteredProducts.length > 1 ? 's' : ''}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default ProductsPage;
