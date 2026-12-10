import React, { useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/initialStore';
import { ResilientImage } from './ResilientImage';

export const SlideOverDrawer: React.FC = () => {
  const {
    drawerMode,
    closeDrawer,
    openDrawer,
    cart,
    wishlist,
    products,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    moveWishlistToBag,
    toggleWishlist,
    navigate,
  } = useStore();

  useEffect(() => {
    if (!drawerMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerMode, closeDrawer]);

  if (!drawerMode) return null;

  const isCart = drawerMode === 'cart';

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/40 flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={isCart ? 'Your Shopping Bag' : 'Your Wishlist'}
    >
      <aside className="w-full max-w-md min-h-screen bg-light-surface border-l border-light-outline-variant flex flex-col justify-between p-6 shadow-xl">
        <div className="flex flex-col min-h-0 flex-1">
          <div className="flex items-center justify-between pb-4 border-b border-light-outline-variant">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => openDrawer('cart')}
                className={`font-headline text-headline-md transition-colors cursor-pointer ${
                  isCart ? 'text-light-on-surface' : 'text-light-on-surface-variant/60 hover:text-light-on-surface'
                }`}
              >
                Shopping Bag
              </button>
              <span className="text-light-outline-variant">/</span>
              <button
                type="button"
                onClick={() => openDrawer('wishlist')}
                className={`font-headline text-headline-md transition-colors cursor-pointer ${
                  !isCart ? 'text-light-on-surface' : 'text-light-on-surface-variant/60 hover:text-light-on-surface'
                }`}
              >
                Wishlist
              </button>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close drawer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container text-light-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="py-6 flex flex-col gap-4 overflow-y-auto flex-1">
            {isCart ? (
              cart.length === 0 ? (
                <div className="py-12 text-center flex flex-col items-center gap-4">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Your shopping bag is currently empty.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'catalog', category: 'all' })}
                    className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                cart.map((entry) => {
                  const p = products.find((prod) => prod.id === entry.productId);
                  if (!p) return null;
                  return (
                    <div
                      key={`${p.id}-${entry.finish}`}
                      className="flex items-center gap-4 p-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
                    >
                      <ResilientImage
                        src={p.image}
                        alt={p.title}
                        className="w-16 h-20 object-cover rounded shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <button
                          type="button"
                          onClick={() => navigate({ name: 'product', productId: p.id })}
                          className="font-title text-title-md text-light-on-surface hover:text-light-primary text-left truncate block w-full cursor-pointer"
                        >
                          {p.title}
                        </button>
                        <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                          {entry.finish}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-body text-body-sm text-light-primary tabular-nums">
                            {formatINR(p.price * entry.qty)}
                          </span>
                          <div className="inline-flex items-center rounded-full border border-light-outline-variant px-2 py-0.5 gap-2.5">
                            <button
                              type="button"
                              onClick={() => updateCartQty(p.id, entry.finish, -1)}
                              aria-label="Decrease quantity"
                              className="text-light-on-surface hover:text-light-primary font-label text-label-md cursor-pointer"
                            >
                              −
                            </button>
                            <span className="font-body text-body-sm tabular-nums">{entry.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(p.id, entry.finish, 1)}
                              aria-label="Increase quantity"
                              className="text-light-on-surface hover:text-light-primary font-label text-label-md cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(p.id, entry.finish)}
                        aria-label={`Remove ${p.title}`}
                        className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  );
                })
              )
            ) : wishlist.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-4">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  No saved pieces yet. Tap the heart on any piece to save it.
                </p>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'catalog', category: 'all' })}
                  className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  Browse Collection
                </button>
              </div>
            ) : (
              wishlist.map((id) => {
                const p = products.find((prod) => prod.id === id);
                if (!p) return null;
                return (
                  <div
                    key={p.id}
                    className="flex items-center gap-4 p-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
                  >
                    <ResilientImage
                      src={p.image}
                      alt={p.title}
                      className="w-16 h-20 object-cover rounded shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => navigate({ name: 'product', productId: p.id })}
                        className="font-title text-title-md text-light-on-surface hover:text-light-primary text-left truncate block w-full cursor-pointer"
                      >
                        {p.title}
                      </button>
                      <p className="font-body text-body-sm text-light-primary tabular-nums mt-0.5">
                        {formatINR(p.price)}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(p.id)}
                        className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary mt-1 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        moveWishlistToBag(p.id);
                        openDrawer('cart');
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors shrink-0 cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
          {isCart ? (
            <>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
                <span className="font-title text-title-lg text-light-primary tabular-nums">
                  {formatINR(cartSubtotal)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigate({ name: 'bag', section: 'bag' })}
                className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-150 cursor-pointer"
              >
                View Bag &amp; Checkout
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => navigate({ name: 'bag', section: 'wishlist' }, 'wishlist-section')}
              className="w-full py-3.5 rounded-full border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
            >
              Open Full Bag &amp; Wishlist
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
