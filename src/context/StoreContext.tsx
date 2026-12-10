import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_ORDERS, INITIAL_PRODUCTS } from '../data/initialStore';
import {
  CartItem,
  CategoryKey,
  FinishOption,
  Order,
  OrderStatus,
  PageRoute,
  Product,
} from '../types/store';

const STORAGE_KEYS = {
  products: 'femenique_products_v1',
  cart: 'femenique_cart_v1',
  wishlist: 'femenique_wishlist_v1',
  orders: 'femenique_orders_v1',
  giftNote: 'femenique_gift_note_v1',
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'home') return { name: 'home' };
  if (hash.startsWith('catalog')) {
    const parts = hash.split('/');
    const cat = parts[1] as CategoryKey | 'all' | undefined;
    return { name: 'catalog', category: cat || 'all' };
  }
  if (hash.startsWith('product/')) {
    const productId = hash.slice('product/'.length);
    return { name: 'product', productId: productId || INITIAL_PRODUCTS[0].id };
  }
  if (hash === 'wishlist') return { name: 'bag', section: 'wishlist' };
  if (hash === 'bag') return { name: 'bag', section: 'bag' };
  if (hash.startsWith('admin')) {
    const parts = hash.split('/');
    const sec = parts[1] as 'overview' | 'orders' | 'inventory' | undefined;
    return { name: 'admin', section: sec || 'overview' };
  }
  return { name: 'home' };
}

function routeToHash(route: PageRoute): string {
  switch (route.name) {
    case 'home':
      return '#home';
    case 'catalog':
      return route.category && route.category !== 'all'
        ? `#catalog/${route.category}`
        : '#catalog';
    case 'product':
      return `#product/${route.productId}`;
    case 'bag':
      return route.section === 'wishlist' ? '#wishlist' : '#bag';
    case 'admin':
      return route.section && route.section !== 'overview'
        ? `#admin/${route.section}`
        : '#admin';
  }
}

interface StoreContextValue {
  route: PageRoute;
  navigate: (route: PageRoute, scrollTargetId?: string) => void;
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  giftNote: string;
  setGiftNote: (note: string) => void;
  drawerMode: 'cart' | 'wishlist' | null;
  openDrawer: (mode: 'cart' | 'wishlist') => void;
  closeDrawer: () => void;
  quickViewProductId: string | null;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
  addToCart: (productId: string, qty?: number, finish?: FinishOption, openBagDrawer?: boolean) => void;
  updateCartQty: (productId: string, finish: FinishOption, delta: number) => void;
  removeFromCart: (productId: string, finish: FinishOption) => void;
  toggleWishlist: (productId: string) => void;
  moveWishlistToBag: (productId: string) => void;
  placeOrder: (customer: { name: string; email: string; city: string }) => Order | null;
  updateProductStock: (productId: string, delta: number) => void;
  addProduct: (input: {
    title: string;
    category: CategoryKey;
    price: number;
    material?: string;
    stock?: number;
  }) => Product;
  toggleOrderStatus: (orderId: string) => void;
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [products, setProducts] = useState<Product[]>(() =>
    loadJSON(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadJSON(STORAGE_KEYS.cart, [
      { productId: 'etoile-bow-drops', finish: '18k Gold Vermeil', qty: 1 },
      { productId: 'velvet-ribbon-locket', finish: '18k Gold Vermeil', qty: 1 },
    ])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadJSON(STORAGE_KEYS.wishlist, ['rose-garnet-ring', 'coquette-bow-pendant'])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadJSON(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );
  const [giftNote, setGiftNote] = useState<string>(() =>
    loadJSON(STORAGE_KEYS.giftNote, '')
  );

  const [drawerMode, setDrawerMode] = useState<'cart' | 'wishlist' | null>(null);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.giftNote, JSON.stringify(giftNote));
  }, [giftNote]);

  const navigate = (nextRoute: PageRoute, scrollTargetId?: string) => {
    setDrawerMode(null);
    setQuickViewProductId(null);
    setRoute(nextRoute);
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    requestAnimationFrame(() => {
      if (scrollTargetId) {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const addToCart = (
    productId: string,
    qty = 1,
    finish: FinishOption = '18k Gold Vermeil',
    openBagDrawer = true
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.finish === finish
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], qty: updated[idx].qty + qty };
        return updated;
      }
      return [...prev, { productId, finish, qty }];
    });
    if (openBagDrawer) {
      setDrawerMode('cart');
    }
  };

  const updateCartQty = (productId: string, finish: FinishOption, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.finish === finish
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (productId: string, finish: FinishOption) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.finish === finish))
    );
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const moveWishlistToBag = (productId: string) => {
    addToCart(productId, 1, '18k Gold Vermeil', false);
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }, [cart, products]);

  const placeOrder = (customer: {
    name: string;
    email: string;
    city: string;
  }): Order | null => {
    if (cart.length === 0) return null;

    const piecesSummary = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return '';
        return item.qty > 1 ? `${product.title} (×${item.qty})` : product.title;
      })
      .filter(Boolean)
      .join(', ');

    const nextNum = 1049 + orders.length - INITIAL_ORDERS.length;
    const newOrder: Order = {
      id: `#FMQ-${nextNum}`,
      customer: customer.name.trim(),
      email: customer.email.trim(),
      city: customer.city.trim() || 'Mumbai',
      piecesSummary,
      giftNote: giftNote.trim() || undefined,
      status: 'Packing',
      total: cartSubtotal,
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Decrement stock for ordered items
    setProducts((prev) =>
      prev.map((prod) => {
        const orderedQty = cart
          .filter((c) => c.productId === prod.id)
          .reduce((s, c) => s + c.qty, 0);
        if (orderedQty === 0) return prod;
        return { ...prod, stock: Math.max(0, prod.stock - orderedQty) };
      })
    );

    setCart([]);
    setGiftNote('');
    return newOrder;
  };

  const updateProductStock = (productId: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p
      )
    );
  };

  const addProduct = (input: {
    title: string;
    category: CategoryKey;
    price: number;
    material?: string;
    stock?: number;
  }): Product => {
    const categoryDefaults: Record<CategoryKey, string> = {
      earrings: INITIAL_PRODUCTS[0].image,
      necklaces: INITIAL_PRODUCTS[1].image,
      rings: INITIAL_PRODUCTS[2].image,
      bracelets: INITIAL_PRODUCTS[3].image,
    };
    const nextSkuNum = 90 + products.length;
    const id =
      input.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      nextSkuNum;
    const image = categoryDefaults[input.category];
    const newProduct: Product = {
      id,
      sku: `FMQ-0${nextSkuNum}`,
      title: input.title.trim(),
      category: input.category,
      price: Math.max(100, Math.round(input.price)),
      material: input.material?.trim() || '18k Vermeil · Freshwater Pearl',
      description:
        'Small-batch atelier silhouette hand-finished in 2.5-micron 18k gold vermeil over recycled 925 sterling silver, arriving in our burgundy velvet box.',
      badge: 'New Arrival',
      image,
      gallery: [image, INITIAL_PRODUCTS[0].gallery[1], INITIAL_PRODUCTS[0].gallery[2]],
      dimensions: [
        '2.5-micron 18k recycled gold over 925 sterling silver',
        'Arrives in burgundy velvet keepsake box',
        'Two-year Femenique Atelier care warranty',
      ],
      stock: input.stock ?? 10,
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const toggleOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: (o.status === 'Packing' ? 'Fulfilled' : 'Packing') as OrderStatus,
            }
          : o
      )
    );
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        products,
        cart,
        wishlist,
        orders,
        giftNote,
        setGiftNote,
        drawerMode,
        openDrawer: (mode) => setDrawerMode(mode),
        closeDrawer: () => setDrawerMode(null),
        quickViewProductId,
        openQuickView: (id) => setQuickViewProductId(id),
        closeQuickView: () => setQuickViewProductId(null),
        addToCart,
        updateCartQty,
        removeFromCart,
        toggleWishlist,
        moveWishlistToBag,
        placeOrder,
        updateProductStock,
        addProduct,
        toggleOrderStatus,
        cartCount,
        wishlistCount,
        cartSubtotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
