import React, { useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/initialStore';
import { ResilientImage } from './ResilientImage';

export const QuickViewModal: React.FC = () => {
  const { quickViewProductId, closeQuickView, products, addToCart, navigate } = useStore();

  useEffect(() => {
    if (!quickViewProductId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProductId, closeQuickView]);

  if (!quickViewProductId) return null;

  const product = products.find((p) => p.id === quickViewProductId);
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/45 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuickView();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.title}`}
    >
      <div className="bg-light-surface rounded-xl border border-light-outline-variant max-w-2xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-xl">
        <div className="bg-light-surface-container aspect-square md:aspect-auto">
          <ResilientImage
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {product.title}
              </h3>
              <button
                type="button"
                onClick={closeQuickView}
                aria-label="Close quick view"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container text-light-on-surface shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>
            <span className="font-title text-title-lg text-light-primary tabular-nums">
              {formatINR(product.price)}
            </span>
            <p className="font-mono text-mono-sm text-light-on-surface-variant">
              {product.material}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                closeQuickView();
                addToCart(product.id, 1, '18k Gold Vermeil', true);
              }}
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-150 cursor-pointer"
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => navigate({ name: 'product', productId: product.id })}
              className="w-full py-2.5 rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-md hover:border-light-primary hover:text-light-primary transition-colors duration-150 cursor-pointer"
            >
              View Full Piece Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
