import React, { useEffect, useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { CategoryKey } from '../types/store';

interface CatalogPageProps {
  initialCategory?: CategoryKey | 'all';
}

export const CatalogPage: React.FC<CatalogPageProps> = ({ initialCategory = 'all' }) => {
  const { products, navigate } = useStore();
  const [activeCategory, setActiveCategory] = useState<CategoryKey | 'all'>(initialCategory);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const displayedProducts = useMemo(() => {
    const filtered =
      activeCategory === 'all'
        ? products
        : products.filter((p) => p.category === activeCategory);

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [products, activeCategory, sortBy]);

  return (
    <main className="flex-1">
      {/* Collection Editorial Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-4">
          <nav
            aria-label="Breadcrumb"
            className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => navigate({ name: 'home' })}
              className="hover:text-light-primary cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-light-on-surface">Shop All Jewelry</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                The Atelier Collection
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xl mt-2 text-pretty">
                Romantic 18k gold vermeil pieces adorned with silk-inspired bows, natural wine garnets, and luminous freshwater pearls.
              </p>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {displayedProducts.length}{' '}
              {displayedProducts.length === 1 ? 'Piece Available' : 'Pieces Available'}
            </span>
          </div>
        </div>
      </section>

      {/* Filter & Sort Bar */}
      <section className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter by category"
          >
            {(
              [
                { key: 'all', label: 'All Pieces' },
                { key: 'earrings', label: 'Earrings' },
                { key: 'necklaces', label: 'Necklaces' },
                { key: 'rings', label: 'Rings' },
                { key: 'bracelets', label: 'Bracelets' },
              ] as const
            ).map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sort-select"
              className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap"
            >
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
              }
              className="rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-sm px-4 py-1.5 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section id="catalog-grid" className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {displayedProducts.length === 0 ? (
            <div className="py-16 text-center bg-light-surface-container-low rounded-xl border border-light-outline-variant">
              <p className="font-body text-body-lg text-light-on-surface-variant mb-4">
                No jewelry pieces found in this category.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
              >
                Show All Pieces
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
