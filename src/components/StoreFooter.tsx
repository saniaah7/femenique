import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BowLogo } from './BowLogo';

export const StoreFooter: React.FC = () => {
  const { navigate } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="contact"
      className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-light-outline/30">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <BowLogo variant="footer" />
            <p className="font-body text-body-md text-light-inverse-on-surface/80 max-w-xs text-pretty">
              Romantic fine &amp; demi-fine jewelry in deep wine, warm gold, and heirloom pearl.
            </p>
          </div>

          {/* Collections Column */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-md uppercase text-light-inverse-primary">
              Collections
            </h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-light-inverse-on-surface/85">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'catalog', category: 'earrings' })}
                  className="hover:text-light-inverse-primary transition-colors duration-150 cursor-pointer"
                >
                  Earrings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'catalog', category: 'necklaces' })}
                  className="hover:text-light-inverse-primary transition-colors duration-150 cursor-pointer"
                >
                  Necklaces
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'catalog', category: 'rings' })}
                  className="hover:text-light-inverse-primary transition-colors duration-150 cursor-pointer"
                >
                  Rings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'catalog', category: 'bracelets' })}
                  className="hover:text-light-inverse-primary transition-colors duration-150 cursor-pointer"
                >
                  Bracelets
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Atelier Column */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-md uppercase text-light-inverse-primary">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-light-inverse-on-surface/85">
              <li>concierge@femenique.com</li>
              <li>Mon–Fri, 10am – 6pm EST</li>
              <li>Private Appointments · SoHo &amp; Le Marais</li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'admin', section: 'overview' })}
                  className="text-light-inverse-primary hover:underline cursor-pointer mt-1"
                >
                  Store Admin Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-md uppercase text-light-inverse-primary">
              Private Previews
            </h3>
            <p className="font-body text-body-sm text-light-inverse-on-surface/80 text-balance">
              Receive early access to small-batch drops &amp; atelier notes.
            </p>
            <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address for private previews"
                className="w-full px-4 py-2.5 rounded-full bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-sm border-0 focus:ring-2 focus:ring-light-inverse-primary focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors duration-150 shrink-0 cursor-pointer"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="font-body text-body-sm text-light-inverse-primary">
                Thank you — you are on the list for our next atelier preview.
              </p>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-light-inverse-on-surface/70">
          <span>© 2026 Femenique. All rights reserved.</span>
          <span>18k Recycled Gold Vermeil · Insured Worldwide Delivery</span>
        </div>
      </div>
    </footer>
  );
};
