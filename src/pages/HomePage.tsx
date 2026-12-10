import React, { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import {
  ABOUT_IMAGE,
  CATEGORY_CARDS,
  HERO_IMAGE,
  INSTAGRAM_POSTS,
} from '../data/initialStore';
import { CategoryKey } from '../types/store';

export const HomePage: React.FC = () => {
  const { products, navigate, openQuickView } = useStore();
  const [selectedFilter, setSelectedFilter] = useState<'all' | CategoryKey>('all');

  const signatureProducts = products.slice(0, 4);
  const filteredProducts =
    selectedFilter === 'all'
      ? signatureProducts
      : products.filter((p) => p.category === selectedFilter).slice(0, 4);

  return (
    <main className="flex-1">
      {/* Hero Banner */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <span className="font-label text-label-md uppercase tracking-wider text-light-primary">
                Autumn Atelier Edit
              </span>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Tied in Velvet &amp; Gold
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Heirloom silhouettes in 18k gold vermeil, luminous freshwater pearls, and deep wine garnet—crafted for romantic everyday wear.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate({ name: 'catalog', category: 'all' })}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-150 cursor-pointer"
                >
                  <span>Explore Collection</span>
                </button>
                <a
                  href="#categories"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-light-primary text-light-primary bg-transparent font-label text-label-lg hover:bg-light-primary-container hover:text-light-on-primary-container transition-colors duration-150"
                >
                  <span>Shop by Category</span>
                </a>
              </div>
            </div>

            {/* Right Framed Hero Photograph */}
            <div className="lg:col-span-7">
              <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest p-2">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Femenique 18k gold pearl bow necklace and garnet rings on cream silk and burgundy velvet ribbon"
                  className="w-full aspect-[16/10] object-cover rounded-lg"
                />
                <div className="hidden sm:flex items-center gap-2 absolute bottom-6 left-6 px-4 py-2 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant">
                  <span className="font-body text-body-sm text-light-on-surface">
                    18k Gold Vermeil · Hand-Set Pearls
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section id="categories" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-label text-label-md uppercase text-light-primary block mb-2">
                Curated Silhouettes
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Shop by Category
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Delicate bows, luminous pearls, and warm gold staples designed to layer effortlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {CATEGORY_CARDS.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => navigate({ name: 'catalog', category: cat.key })}
                className="group flex flex-col justify-between bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-4 hover:border-light-primary transition-colors duration-150 h-full text-left cursor-pointer"
              >
                <div className="w-full aspect-square rounded overflow-hidden bg-light-surface-container mb-4">
                  <ResilientImage
                    src={cat.image}
                    alt={cat.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <header className="flex items-center justify-between gap-2 w-full">
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {cat.label}
                  </h3>
                  <span className="font-body text-body-sm text-light-primary">
                    {cat.countLabel}
                  </span>
                </header>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Pieces / Product Grid */}
      <section
        id="featured"
        className="py-16 lg:py-20 bg-light-surface-container-low border-y border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg
                  className="w-4 h-4 text-champagne-sparkle"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" />
                </svg>
                <span className="font-label text-label-md uppercase text-light-primary">
                  Signature Pieces
                </span>
              </div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Beloved by the Atelier
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter signature pieces"
            >
              {(
                [
                  { key: 'all', label: 'All' },
                  { key: 'earrings', label: 'Earrings' },
                  { key: 'necklaces', label: 'Necklaces' },
                  { key: 'rings', label: 'Rings' },
                  { key: 'bracelets', label: 'Bracelets' },
                ] as const
              ).map((tab) => {
                const active = selectedFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFilter(tab.key)}
                    className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onTitleClick={(id) => openQuickView(id)}
              />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() =>
                navigate({
                  name: 'catalog',
                  category: selectedFilter === 'all' ? 'all' : selectedFilter,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-light-primary text-light-primary bg-light-surface-container-lowest font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors duration-150 cursor-pointer"
            >
              <span>View Full Collection ({products.length} Pieces)</span>
            </button>
          </div>
        </div>
      </section>

      {/* About Us / The Femenique Atelier */}
      <section id="about" className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest p-2">
                <ResilientImage
                  src={ABOUT_IMAGE}
                  alt="Femenique jewelry atelier table with burgundy velvet ring boxes and gold sketches"
                  className="w-full aspect-[3/4] object-cover rounded-lg"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <span className="font-label text-label-md uppercase text-light-primary">
                Our Story
              </span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                Crafted Like a Love Letter
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Founded on the belief that fine jewelry should feel personal, poetic, and quietly joyful, Femenique pairs centuries-old goldsmithing with soft coquette details—hand-tied ribbon motifs, warm wine-toned garnets, and luminous freshwater pearls.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                Every piece is cast in small batches using recycled 18k gold vermeil over sterling silver, arriving nestled inside our signature burgundy velvet keepsake box.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-light-outline-variant w-full max-w-lg">
                <div>
                  <span className="font-headline text-headline-md text-light-primary block">
                    18k
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Gold Vermeil
                  </span>
                </div>
                <div>
                  <span className="font-headline text-headline-md text-light-primary block">
                    100%
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Recycled Silver
                  </span>
                </div>
                <div>
                  <span className="font-headline text-headline-md text-light-primary block">
                    2-Year
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Atelier Care
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Integration */}
      <section className="py-16 lg:py-20 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-label text-label-md uppercase text-light-primary block mb-2">
                In the Wild
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                @femenique
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: 'catalog', category: 'all' })}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-light-primary text-light-primary bg-transparent font-label text-label-lg hover:bg-light-primary-container hover:text-light-on-primary-container transition-colors duration-150 self-start sm:self-auto cursor-pointer"
            >
              <span>Shop the Feed</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {INSTAGRAM_POSTS.map((post, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => navigate({ name: 'catalog', category: post.category })}
                className="group relative aspect-square rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container cursor-pointer"
              >
                <ResilientImage
                  src={post.image}
                  alt={post.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
