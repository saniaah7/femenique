import React from 'react';
import { QuickViewModal } from './components/QuickViewModal';
import { SlideOverDrawer } from './components/SlideOverDrawer';
import { StoreFooter } from './components/StoreFooter';
import { StoreHeader } from './components/StoreHeader';
import { StoreProvider, useStore } from './context/StoreContext';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { BagWishlistPage } from './pages/BagWishlistPage';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';

const AppShell: React.FC = () => {
  const { route } = useStore();

  if (route.name === 'admin') {
    return (
      <>
        <AdminPanelPage />
        <SlideOverDrawer />
        <QuickViewModal />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <StoreHeader />

      {route.name === 'home' && <HomePage />}
      {route.name === 'catalog' && <CatalogPage initialCategory={route.category} />}
      {route.name === 'product' && <ProductDetailPage productId={route.productId} />}
      {route.name === 'bag' && <BagWishlistPage />}

      <StoreFooter />
      <SlideOverDrawer />
      <QuickViewModal />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
