import React from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/initialStore';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onTitleClick?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onTitleClick }) => {
  const { wishlist, toggleWishlist, addToCart, navigate, openQuickView } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  const handleOpen = () => {
    if (onTitleClick) {
      onTitleClick(product.id);
    } else {
      navigate({ name: 'product', productId: product.id });
    }
  };

  return (
    <article className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden flex flex-col justify-between p-4 gap-3 h-full transition-colors duration-150 hover:border-light-primary/50">
      <div>
        <div className="relative aspect-[3/4] rounded bg-light-surface-container overflow-hidden mb-3">
          <button
            type="button"
            onClick={() => navigate({ name: 'product', productId: product.id })}
            aria-label={`View ${product.title}`}
            className="w-full h-full block cursor-pointer"
          >
            <ResilientImage
              src={product.image}
              alt={product.title}
              fallbackLabel={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </button>

          {product.badge && (
            <span
              role="status"
              className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md pointer-events-none"
            >
              {product.badge}
            </span>
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={
              isWishlisted
                ? `Remove ${product.title} from wishlist`
                : `Save ${product.title} to wishlist`
            }
            className={`absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant hover:bg-light-primary-container transition-colors duration-150 cursor-pointer ${
              isWishlisted ? 'text-light-primary' : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-title-md"
              style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
            >
              favorite
            </span>
          </button>

          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            aria-label={`Quick view ${product.title}`}
            className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:border-light-primary hover:text-light-primary whitespace-nowrap cursor-pointer"
          >
            Quick View
          </button>
        </div>

        <header className="flex flex-col gap-1">
          <button
            type="button"
            onClick={handleOpen}
            className="text-left font-title text-title-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 cursor-pointer"
          >
            {product.title}
          </button>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {product.material}
          </p>
        </header>
      </div>

      <footer className="flex items-center justify-between pt-3 border-t border-light-outline-variant gap-2">
        <span className="font-body text-title-md text-light-primary tabular-nums">
          {formatINR(product.price)}
        </span>
        <button
          type="button"
          onClick={() => addToCart(product.id, 1, '18k Gold Vermeil', true)}
          disabled={product.stock === 0}
          className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {product.stock === 0 ? 'Sold Out' : 'Add to Bag'}
        </button>
      </footer>
    </article>
  );
};
