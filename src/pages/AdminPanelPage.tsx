import React, { useMemo, useState } from 'react';
import { BowLogo } from '../components/BowLogo';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/initialStore';
import { CategoryKey } from '../types/store';

const CATEGORY_NAME: Record<CategoryKey, string> = {
  earrings: 'Earrings',
  necklaces: 'Necklaces',
  rings: 'Rings',
  bracelets: 'Bracelets',
};

export const AdminPanelPage: React.FC = () => {
  const {
    products,
    orders,
    wishlist,
    navigate,
    updateProductStock,
    addProduct,
    toggleOrderStatus,
  } = useStore();

  const [activeNav, setActiveNav] = useState<'overview' | 'orders' | 'inventory'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderFilter, setOrderFilter] = useState<'all' | 'Packing' | 'Fulfilled'>('all');
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState<CategoryKey>('earrings');
  const [newPrice, setNewPrice] = useState('14500');
  const [newMaterial, setNewMaterial] = useState('18k Vermeil · Freshwater Pearl');

  const query = searchQuery.trim().toLowerCase();

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesStatus = orderFilter === 'all' || order.status === orderFilter;
      const matchesQuery =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.piecesSummary.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [orders, orderFilter, query]);

  const filteredInventory = useMemo(() => {
    return products.filter((p) => {
      if (!query) return true;
      return (
        p.title.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    });
  }, [products, query]);

  const packingCount = useMemo(
    () => orders.filter((o) => o.status === 'Packing').length,
    [orders]
  );

  const lowStockCount = useMemo(
    () => products.filter((p) => p.stock < 5).length,
    [products]
  );

  const monthlyRevenue = useMemo(() => {
    const baseRevenue = 2335600;
    const orderSum = orders.reduce((s, o) => s + o.total, 0);
    return baseRevenue + orderSum;
  }, [orders]);

  const scrollToSection = (section: 'overview' | 'orders' | 'inventory') => {
    setActiveNav(section);
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddPieceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addProduct({
      title: newTitle,
      category: newCat,
      price: Number(newPrice) || 14500,
      material: newMaterial,
      stock: 10,
    });
    setNewTitle('');
    setNewPrice('14500');
    setAddModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      {/* Persistent Chocolate Brown Admin Sidebar */}
      <aside className="lg:w-64 lg:min-h-screen bg-light-inverse-surface text-light-inverse-on-surface flex flex-col justify-between p-6 border-b lg:border-b-0 lg:border-r border-light-outline-variant shrink-0">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between lg:justify-start gap-3">
            <button
              type="button"
              onClick={() => navigate({ name: 'home' })}
              className="text-left cursor-pointer"
            >
              <BowLogo variant="admin" />
            </button>
          </div>

          {/* Sidebar Navigation */}
          <nav aria-label="Admin navigation" className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto">
            <button
              type="button"
              onClick={() => scrollToSection('overview')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-full font-label text-label-md whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                activeNav === 'overview'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-inverse-on-surface/85 hover:bg-light-surface-container-highest/15'
              }`}
            >
              <span className="material-symbols-outlined text-title-md">dashboard</span>
              <span>Overview</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('orders')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-full font-label text-label-md whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                activeNav === 'orders'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-inverse-on-surface/85 hover:bg-light-surface-container-highest/15'
              }`}
            >
              <span className="material-symbols-outlined text-title-md">receipt_long</span>
              <span>Orders</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('inventory')}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-full font-label text-label-md whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                activeNav === 'inventory'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-inverse-on-surface/85 hover:bg-light-surface-container-highest/15'
              }`}
            >
              <span className="material-symbols-outlined text-title-md">diamond</span>
              <span>Inventory</span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ name: 'catalog', category: 'all' })}
              className="flex items-center gap-3 px-4 py-2.5 rounded-full text-light-inverse-on-surface/85 hover:bg-light-surface-container-highest/15 font-label text-label-md whitespace-nowrap transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md">category</span>
              <span>Collections</span>
            </button>
          </nav>
        </div>

        {/* Bottom Storefront Link */}
        <div className="hidden lg:flex flex-col gap-3 pt-6 border-t border-light-outline/30">
          <button
            type="button"
            onClick={() => navigate({ name: 'home' })}
            className="flex items-center justify-between px-4 py-2.5 rounded-full border border-light-inverse-primary/40 text-light-inverse-on-surface hover:bg-light-primary hover:border-light-primary font-label text-label-md transition-colors duration-150 cursor-pointer"
          >
            <span>View Storefront</span>
            <span className="material-symbols-outlined text-title-md">open_in_new</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Store Overview
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant hidden sm:block">
              Manage jewelry inventory, velvet gift orders, and collections.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="material-symbols-outlined text-title-md text-light-on-surface-variant">
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders or SKU..."
                aria-label="Search orders or SKU"
                className="bg-transparent border-0 p-0 text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none w-44"
              />
            </div>

            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add
              </span>
              <span>Add Piece</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 flex flex-col gap-8 max-w-7xl w-full mx-auto">
          {/* KPI Summary Row */}
          <section
            id="overview"
            aria-label="Key store metrics"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch"
          >
            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                  Monthly Revenue
                </span>
                <span className="material-symbols-outlined text-title-md text-light-primary">
                  payments
                </span>
              </div>
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {formatINR(monthlyRevenue)}
              </span>
              <span className="font-body text-body-sm text-light-primary">
                +14.2% vs last month
              </span>
            </article>

            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                  Active Orders
                </span>
                <span className="material-symbols-outlined text-title-md text-light-primary">
                  local_shipping
                </span>
              </div>
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {36 + packingCount}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {packingCount} awaiting velvet wrap
              </span>
            </article>

            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                  Low Stock Pieces
                </span>
                <span className="material-symbols-outlined text-title-md text-light-primary">
                  inventory_2
                </span>
              </div>
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {lowStockCount}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Under 5 units remaining
              </span>
            </article>

            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                  Wishlist Saves
                </span>
                <span className="material-symbols-outlined text-title-md text-light-primary">
                  favorite
                </span>
              </div>
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {410 + wishlist.length}
              </span>
              <span className="font-body text-body-sm text-light-primary">
                +28 saves this week
              </span>
            </article>
          </section>

          {/* Recent Orders Table */}
          <section
            id="orders"
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden"
          >
            <div className="p-5 sm:p-6 border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Recent Orders
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Track fulfillment, gift notes, and insured parcel dispatch. Click a status to update fulfillment.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'Packing', 'Fulfilled'] as const).map((status) => {
                  const active = orderFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setOrderFilter(status)}
                      className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {status === 'all' ? 'All' : status}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-md text-light-on-surface-variant uppercase">
                    <th className="py-3.5 px-5">Order</th>
                    <th className="py-3.5 px-5">Customer</th>
                    <th className="py-3.5 px-5">Pieces</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-light-surface-container-low/60 transition-colors duration-150"
                    >
                      <td className="py-4 px-5 font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap">
                        {order.id}
                      </td>
                      <td className="py-4 px-5 text-light-on-surface whitespace-nowrap">
                        {order.customer}
                      </td>
                      <td className="py-4 px-5 text-light-on-surface-variant">
                        <div>{order.piecesSummary}</div>
                        {order.giftNote && (
                          <div className="font-body text-body-sm text-light-primary/80 mt-0.5">
                            Gift note: &ldquo;{order.giftNote}&rdquo;
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-5">
                        <button
                          type="button"
                          onClick={() => toggleOrderStatus(order.id)}
                          title="Toggle order fulfillment status"
                          className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                            order.status === 'Packing'
                              ? 'bg-light-primary-container text-light-on-primary-container hover:bg-blush-ribbon'
                              : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                          }`}
                        >
                          {order.status}
                        </button>
                      </td>
                      <td className="py-4 px-5 text-right text-light-on-surface tabular-nums whitespace-nowrap">
                        {formatINR(order.total)}
                      </td>
                    </tr>
                  ))}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 px-5 text-center text-light-on-surface-variant font-body text-body-sm"
                      >
                        No orders match your filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Product Inventory Table */}
          <section
            id="inventory"
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden"
          >
            <div className="p-5 sm:p-6 border-b border-light-outline-variant flex items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Jewelry Inventory
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Adjust live piece quantities across categories.
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {filteredInventory.length} SKUs
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-md text-light-on-surface-variant uppercase">
                    <th className="py-3.5 px-5">Piece</th>
                    <th className="py-3.5 px-5">SKU</th>
                    <th className="py-3.5 px-5">Category</th>
                    <th className="py-3.5 px-5">Price</th>
                    <th className="py-3.5 px-5">Stock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {filteredInventory.map((item) => (
                    <tr key={item.id}>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <ResilientImage
                            src={item.image}
                            alt={item.title}
                            className="w-11 h-12 object-cover rounded shrink-0"
                          />
                          <button
                            type="button"
                            onClick={() => navigate({ name: 'product', productId: item.id })}
                            className="font-title text-title-md text-light-on-surface hover:text-light-primary text-left cursor-pointer"
                          >
                            {item.title}
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-5 font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
                        {item.sku}
                      </td>
                      <td className="py-4 px-5 text-light-on-surface-variant">
                        {CATEGORY_NAME[item.category]}
                      </td>
                      <td className="py-4 px-5 text-light-primary tabular-nums whitespace-nowrap">
                        {formatINR(item.price)}
                      </td>
                      <td className="py-4 px-5">
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => updateProductStock(item.id, -1)}
                            aria-label={`Decrease stock for ${item.title}`}
                            className="w-7 h-7 rounded-full border border-light-outline-variant hover:border-light-primary text-light-on-surface cursor-pointer"
                          >
                            −
                          </button>
                          <span
                            className={`font-body text-body-md tabular-nums min-w-6 text-center ${
                              item.stock < 5 ? 'text-light-primary font-medium' : ''
                            }`}
                          >
                            {item.stock}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateProductStock(item.id, 1)}
                            aria-label={`Increase stock for ${item.title}`}
                            className="w-7 h-7 rounded-full border border-light-outline-variant hover:border-light-primary text-light-on-surface cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

      {/* Add New Piece Modal */}
      {addModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/45 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddModalOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Add New Jewelry Piece"
        >
          <div className="bg-light-surface rounded-xl border border-light-outline-variant max-w-md w-full p-6 flex flex-col gap-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Add New Jewelry Piece
              </h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>

            <form onSubmit={handleAddPieceSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="new-title"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Piece Name
                </label>
                <input
                  id="new-title"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Juliette Pearl Choker"
                  className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2 text-body-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="new-cat"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Category
                  </label>
                  <select
                    id="new-cat"
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value as CategoryKey)}
                    className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 text-body-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  >
                    <option value="earrings">Earrings</option>
                    <option value="necklaces">Necklaces</option>
                    <option value="rings">Rings</option>
                    <option value="bracelets">Bracelets</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="new-price"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Price (₹)
                  </label>
                  <input
                    id="new-price"
                    type="number"
                    required
                    min="500"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2 text-body-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="new-material"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Materials
                </label>
                <input
                  id="new-material"
                  type="text"
                  required
                  value={newMaterial}
                  onChange={(e) => setNewMaterial(e.target.value)}
                  className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2 text-body-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-150 mt-2 cursor-pointer"
              >
                Save Piece to Catalog
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
