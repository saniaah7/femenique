import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/initialStore';
import { Order } from '../types/store';

export const BagWishlistPage: React.FC = () => {
  const {
    cart,
    wishlist,
    products,
    giftNote,
    setGiftNote,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    moveWishlistToBag,
    toggleWishlist,
    placeOrder,
    navigate,
  } = useStore();

  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim()) return;
    const created = placeOrder({
      name: customerName,
      email: customerEmail,
      city: customerCity,
    });
    if (created) {
      setConfirmedOrder(created);
      setShowCheckoutForm(false);
      setCustomerName('');
      setCustomerEmail('');
      setCustomerCity('');
    }
  };

  return (
    <main className="flex-1">
      {/* Shopping Bag Section */}
      <section id="bag-section" className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-label text-label-md uppercase text-light-primary block mb-2">
                Atelier Checkout
              </span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface">
                Your Shopping Bag
              </h1>
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: 'catalog', category: 'all' })}
              className="font-label text-label-lg text-light-primary hover:underline text-left cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>

          {confirmedOrder && (
            <div className="mb-8 rounded-xl border border-light-primary/30 bg-light-surface-container-low p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm text-light-primary">
                  Order {confirmedOrder.id} Confirmed — Preparing Shipment
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Thank you, {confirmedOrder.customer}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {confirmedOrder.piecesSummary} · Total {formatINR(confirmedOrder.total)} · Sent to {confirmedOrder.city}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate({ name: 'admin', section: 'orders' })}
                className="px-5 py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer shrink-0"
              >
                Track in Store Admin
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 8 Cols: Bag Line Items + Gift Note */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                {cart.length === 0 ? (
                  <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-8 text-center flex flex-col items-center gap-4">
                    <p className="font-body text-body-lg text-light-on-surface-variant">
                      Your shopping bag is currently empty.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'catalog', category: 'all' })}
                      className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
                    >
                      Browse the Collection
                    </button>
                  </div>
                ) : (
                  cart.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <article
                        key={`${product.id}-${item.finish}`}
                        className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                      >
                        <button
                          type="button"
                          onClick={() => navigate({ name: 'product', productId: product.id })}
                          className="shrink-0 cursor-pointer"
                        >
                          <ResilientImage
                            src={product.image}
                            alt={product.title}
                            className="w-24 h-28 object-cover rounded"
                          />
                        </button>
                        <div className="flex-1 min-w-0 flex flex-col gap-1">
                          <button
                            type="button"
                            onClick={() => navigate({ name: 'product', productId: product.id })}
                            className="font-title text-title-lg text-light-on-surface hover:text-light-primary text-left cursor-pointer"
                          >
                            {product.title}
                          </button>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {item.finish} · {product.material.split('·')[1]?.trim() || '18k Vermeil'}
                          </p>
                          <span className="font-body text-title-md text-light-primary tabular-nums mt-1">
                            {formatINR(product.price)}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 self-end sm:self-center">
                          <div className="inline-flex items-center rounded-full border border-light-outline-variant px-3 py-1.5 gap-3">
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, item.finish, -1)}
                              aria-label="Decrease quantity"
                              className="font-label text-label-lg text-light-on-surface hover:text-light-primary cursor-pointer"
                            >
                              −
                            </button>
                            <span className="font-body text-body-md tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, item.finish, 1)}
                              aria-label="Increase quantity"
                              className="font-label text-label-lg text-light-on-surface hover:text-light-primary cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id, item.finish)}
                            className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>

              {/* Complimentary Velvet Bow Gift Note */}
              <div className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-5 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-light-primary"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" />
                  </svg>
                  <label
                    htmlFor="gift-note"
                    className="font-title text-title-md text-light-on-surface"
                  >
                    Complimentary Handwritten Gift Note
                  </label>
                </div>
                <textarea
                  id="gift-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write a personal message to be tucked inside the burgundy velvet box..."
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-sm p-3 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Right 4 Cols: Order Summary */}
            <aside className="lg:col-span-4 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-light-on-surface pb-3 border-b border-light-outline-variant">
                Order Summary
              </h2>

              <div className="flex flex-col gap-3 font-body text-body-md">
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Subtotal</span>
                  <span className="text-light-on-surface tabular-nums">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Silk Bow Pouch &amp; Box</span>
                  <span className="text-light-primary">Included</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Insured Delivery</span>
                  <span className="text-light-primary">
                    {cartSubtotal >= 12500 || cartSubtotal === 0 ? 'Complimentary' : formatINR(450)}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-title text-title-lg text-light-on-surface">Total</span>
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  {formatINR(
                    cartSubtotal === 0
                      ? 0
                      : cartSubtotal >= 12500
                        ? cartSubtotal
                        : cartSubtotal + 450
                  )}
                </span>
              </div>

              {!showCheckoutForm ? (
                <button
                  type="button"
                  disabled={cart.length === 0}
                  onClick={() => setShowCheckoutForm(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Proceed to Checkout</span>
                </button>
              ) : (
                <form
                  onSubmit={handleCheckoutSubmit}
                  className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant"
                >
                  <span className="font-label text-label-md text-light-primary uppercase">
                    Recipient Details
                  </span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    aria-label="Full name"
                    className="w-full rounded bg-light-surface border border-light-outline-variant px-3.5 py-2 text-body-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Email address"
                    className="w-full rounded bg-light-surface border border-light-outline-variant px-3.5 py-2 text-body-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    placeholder="Delivery city"
                    aria-label="Delivery city"
                    className="w-full rounded bg-light-surface border border-light-outline-variant px-3.5 py-2 text-body-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="submit"
                      className="flex-1 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
                    >
                      Confirm Order
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCheckoutForm(false)}
                      className="px-4 py-3 rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-md hover:border-light-primary cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Saved Wishlist Section */}
      <section
        id="wishlist-section"
        className="py-16 bg-light-surface-container-low border-t border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-label text-label-md uppercase text-light-primary block mb-2">
                Curated Favorites
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Saved Wishlist
              </h2>
            </div>
          </div>

          {wishlist.length === 0 ? (
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-8 text-center">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your wishlist is empty. Tap the heart icon on any piece in the collection to save it here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {wishlist.map((id) => {
                const product = products.find((p) => p.id === id);
                if (!product) return null;
                return (
                  <article
                    key={product.id}
                    className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden flex flex-col justify-between p-4 gap-3 h-full"
                  >
                    <div>
                      <div className="relative aspect-[3/4] rounded bg-light-surface-container overflow-hidden mb-3">
                        <button
                          type="button"
                          onClick={() => navigate({ name: 'product', productId: product.id })}
                          className="w-full h-full block cursor-pointer"
                        >
                          <ResilientImage
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={`Remove ${product.title} from wishlist`}
                          className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-primary border border-light-outline-variant hover:bg-light-primary-container transition-colors cursor-pointer"
                        >
                          <span
                            className="material-symbols-outlined text-title-md"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            favorite
                          </span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate({ name: 'product', productId: product.id })}
                        className="font-title text-title-lg text-light-on-surface hover:text-light-primary text-left cursor-pointer"
                      >
                        {product.title}
                      </button>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {product.material}
                      </p>
                    </div>
                    <footer className="flex items-center justify-between pt-3 border-t border-light-outline-variant gap-2">
                      <span className="font-body text-title-md text-light-primary tabular-nums">
                        {formatINR(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => moveWishlistToBag(product.id)}
                        className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors duration-150 whitespace-nowrap cursor-pointer"
                      >
                        Move to Bag
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
