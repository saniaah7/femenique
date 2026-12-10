import React, { useEffect, useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/initialStore';
import { FinishOption } from '../types/store';

interface ProductDetailPageProps {
  productId: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  earrings: 'Earrings',
  necklaces: 'Necklaces',
  rings: 'Rings',
  bracelets: 'Bracelets',
};

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId }) => {
  const { products, wishlist, toggleWishlist, addToCart, navigate, openDrawer } = useStore();

  const product = useMemo(
    () => products.find((p) => p.id === productId) || products[0],
    [products, productId]
  );

  const [selectedThumbIndex, setSelectedThumbIndex] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState<FinishOption>('18k Gold Vermeil');
  const [qty, setQty] = useState(1);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setSelectedThumbIndex(0);
    setQty(1);
    setFeedback(null);
  }, [product.id]);

  const isSaved = wishlist.includes(product.id);
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const mainImage = gallery[selectedThumbIndex] || product.image;

  const relatedProducts = useMemo(
    () => products.filter((p) => p.id !== product.id).slice(0, 3),
    [products, product.id]
  );

  const handleAddToBag = () => {
    addToCart(product.id, qty, selectedFinish, false);
    setFeedback(`Added ${qty} × ${product.title} (${selectedFinish}) to your shopping bag.`);
  };

  return (
    <main className="flex-1">
      {/* Product Detail Main Section */}
      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-2 mb-8"
          >
            <button
              type="button"
              onClick={() => navigate({ name: 'home' })}
              className="hover:text-light-primary cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => navigate({ name: 'catalog', category: product.category })}
              className="hover:text-light-primary cursor-pointer"
            >
              {CATEGORY_LABELS[product.category] || 'Collection'}
            </button>
            <span>/</span>
            <span className="text-light-on-surface">{product.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left 7 Cols: Editorial Gallery */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest p-2">
                <ResilientImage
                  src={mainImage}
                  alt={product.title}
                  className="w-full aspect-[4/4.2] object-cover rounded-lg"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                {gallery.map((thumbUrl, idx) => {
                  const active = idx === selectedThumbIndex;
                  const labels = ['Studio view', 'Editorial detail', 'Velvet keepsake box'];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedThumbIndex(idx)}
                      aria-label={labels[idx] || `View ${idx + 1}`}
                      className={`rounded-md overflow-hidden bg-light-surface-container-lowest p-1 transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-2 border-light-primary'
                          : 'border border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      <ResilientImage
                        src={thumbUrl}
                        alt={labels[idx] || product.title}
                        className="w-full aspect-square object-cover rounded-sm"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 5 Cols: Product Info & Actions */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  {product.badge ? (
                    <span
                      role="status"
                      className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md"
                    >
                      {product.badge}
                    </span>
                  ) : (
                    <span className="font-label text-label-md text-light-primary uppercase">
                      {CATEGORY_LABELS[product.category]}
                    </span>
                  )}
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    SKU · {product.sku}
                  </span>
                </div>

                <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                  {product.title}
                </h1>

                <div className="flex items-baseline gap-3">
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {product.stock > 0
                      ? product.stock < 5
                        ? `Only ${product.stock} remaining · Complimentary shipping`
                        : 'In stock · Complimentary shipping'
                      : 'Currently out of stock'}
                  </span>
                </div>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {product.description}
              </p>

              {/* Finish Selector */}
              <div className="flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant">
                <span className="font-label text-label-md text-light-on-surface">
                  Metal Finish: <span className="text-light-primary">{selectedFinish}</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {(['18k Gold Vermeil', 'Rose Gold Vermeil'] as FinishOption[]).map((finish) => {
                    const active = selectedFinish === finish;
                    return (
                      <button
                        key={finish}
                        type="button"
                        onClick={() => setSelectedFinish(finish)}
                        className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        {finish}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Add to Bag */}
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="text-light-on-surface hover:text-light-primary font-label text-label-lg cursor-pointer px-1"
                    >
                      −
                    </button>
                    <span className="font-body text-body-md tabular-nums min-w-4 text-center">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="text-light-on-surface hover:text-light-primary font-label text-label-lg cursor-pointer px-1"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToBag}
                    disabled={product.stock === 0}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-150 cursor-pointer disabled:opacity-50"
                  >
                    <span>
                      {product.stock === 0
                        ? 'Sold Out'
                        : `Add to Bag — ${formatINR(product.price * qty)}`}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-light-primary text-light-primary bg-transparent font-label text-label-lg hover:bg-light-primary-container hover:text-light-on-primary-container transition-colors duration-150 cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    favorite
                  </span>
                  <span>{isSaved ? 'Saved in Wishlist' : 'Save to Wishlist'}</span>
                </button>

                {feedback && (
                  <div className="flex flex-col items-center gap-2 pt-1">
                    <p className="font-body text-body-sm text-light-primary text-center">
                      {feedback}
                    </p>
                    <button
                      type="button"
                      onClick={() => openDrawer('cart')}
                      className="font-label text-label-md text-light-primary underline underline-offset-4 cursor-pointer"
                    >
                      Open Shopping Bag
                    </button>
                  </div>
                )}
              </div>

              {/* Craftsmanship & Care Accordion */}
              <div className="flex flex-col border-t border-light-outline-variant divide-y divide-light-outline-variant pt-2">
                <details open className="py-4 group">
                  <summary className="flex items-center justify-between cursor-pointer list-none font-label text-label-lg text-light-on-surface">
                    <span>Materials &amp; Dimensions</span>
                    <span className="material-symbols-outlined text-title-md text-light-on-surface-variant">
                      expand_more
                    </span>
                  </summary>
                  <ul className="mt-3 flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                    {product.dimensions.map((line, i) => (
                      <li key={i}>· {line}</li>
                    ))}
                  </ul>
                </details>

                <details className="py-4 group">
                  <summary className="flex items-center justify-between cursor-pointer list-none font-label text-label-lg text-light-on-surface">
                    <span>Signature Gift Packaging</span>
                    <span className="material-symbols-outlined text-title-md text-light-on-surface-variant">
                      expand_more
                    </span>
                  </summary>
                  <p className="mt-3 font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Every order arrives in our deep wine burgundy velvet keepsake box, tied with a satin ribbon and accompanied by a cream care cloth.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete the Look */}
      <section className="py-16 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <h2 className="font-headline text-headline-lg text-light-on-surface mb-8">
            Complete the Look
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {relatedProducts.map((rel) => (
              <article
                key={rel.id}
                className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden flex flex-col justify-between p-4 gap-3 h-full"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'product', productId: rel.id })}
                    className="w-full aspect-[3/4] rounded bg-light-surface-container overflow-hidden mb-3 block cursor-pointer"
                  >
                    <ResilientImage
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'product', productId: rel.id })}
                    className="font-title text-title-lg text-light-on-surface hover:text-light-primary text-left cursor-pointer"
                  >
                    {rel.title}
                  </button>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {rel.material}
                  </p>
                </div>
                <footer className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                  <span className="font-body text-title-md text-light-primary tabular-nums">
                    {formatINR(rel.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(rel.id, 1, '18k Gold Vermeil', true)}
                    className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors duration-150 cursor-pointer"
                  >
                    Add to Bag
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
