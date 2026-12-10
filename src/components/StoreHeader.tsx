import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BowLogo } from './BowLogo';

export const StoreHeader: React.FC = () => {
  const { route, navigate, cartCount, wishlistCount, openDrawer } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const go = (next: Parameters<typeof navigate>[0], scrollId?: string) => {
    setMobileMenuOpen(false);
    navigate(next, scrollId);
  };

  const handleWishlistClick = () => {
    setMobileMenuOpen(false);
    if (route.name === 'bag') {
      const el = document.getElementById('wishlist-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    openDrawer('wishlist');
  };

  const handleBagClick = () => {
    setMobileMenuOpen(false);
    if (route.name === 'bag') {
      const el = document.getElementById('bag-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    openDrawer('cart');
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-light-primary text-light-on-primary py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <svg
            className="w-3.5 h-3.5 text-champagne-sparkle shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>
          <p className="font-body text-body-sm tracking-wide">
            Complimentary silk bow gift pouch &amp; insured shipping on orders over ₹12,500
          </p>
          <svg
            className="w-3.5 h-3.5 text-champagne-sparkle shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>
        </div>
      </div>

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-8">
          {/* Left Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            <button
              type="button"
              onClick={() => go({ name: 'catalog', category: 'all' })}
              className={`font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                route.name === 'catalog'
                  ? 'text-light-primary underline underline-offset-4'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => go({ name: 'home' }, 'featured')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Bestsellers
            </button>
            <button
              type="button"
              onClick={() => go({ name: 'home' }, 'about')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => go({ name: 'home' }, 'contact')}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Atelier
            </button>
            <button
              type="button"
              onClick={() => go({ name: 'admin', section: 'overview' })}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Admin
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

          {/* Center Brand Identity Logo */}
          <button
            type="button"
            onClick={() => go({ name: 'home' })}
            aria-label="Femenique Home"
            className="cursor-pointer shrink-0"
          >
            <BowLogo variant="header" />
          </button>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleWishlistClick}
              aria-label="Open wishlist"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined">favorite</span>
              <span
                role="status"
                className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-md tabular-nums"
              >
                {wishlistCount}
              </span>
            </button>

            <button
              type="button"
              onClick={handleBagClick}
              aria-label="Open shopping bag"
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-150 cursor-pointer ${
                route.name === 'bag'
                  ? 'text-light-primary bg-light-primary-container/50'
                  : 'text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <span className="material-symbols-outlined">shopping_bag</span>
              <span
                role="status"
                className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-md tabular-nums"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4 flex flex-col gap-3"
          >
            <button
              type="button"
              onClick={() => go({ name: 'catalog', category: 'all' })}
              className="text-left font-label text-label-lg text-light-on-surface hover:text-light-primary py-1.5"
            >
              Shop Collection
            </button>
            <button
              type="button"
              onClick={() => go({ name: 'home' }, 'featured')}
              className="text-left font-label text-label-lg text-light-on-surface hover:text-light-primary py-1.5"
            >
              Bestsellers
            </button>
            <button
              type="button"
              onClick={() => go({ name: 'home' }, 'about')}
              className="text-left font-label text-label-lg text-light-on-surface hover:text-light-primary py-1.5"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => go({ name: 'bag', section: 'bag' })}
              className="text-left font-label text-label-lg text-light-on-surface hover:text-light-primary py-1.5"
            >
              Bag &amp; Wishlist
            </button>
            <button
              type="button"
              onClick={() => go({ name: 'admin', section: 'overview' })}
              className="text-left font-label text-label-lg text-light-primary py-1.5"
            >
              Store Admin
            </button>
          </nav>
        )}
      </header>
    </>
  );
};
