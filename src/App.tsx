import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { MobileNavigation } from './components/MobileNavigation';
import { ImageSearchModal } from './components/ImageSearchModal';
import { VerifyBrechoModal } from './components/VerifyBrechoModal';

// Buyer Views
import { HomeView } from './views/buyer/HomeView';
import { ExploreView } from './views/buyer/ExploreView';
import { ProductDetailView } from './views/buyer/ProductDetailView';
import { BrechoDetailView } from './views/buyer/BrechoDetailView';
import { FavoritesView } from './views/buyer/FavoritesView';
import { CartView } from './views/buyer/CartView';
import { CheckoutView } from './views/buyer/CheckoutView';
import { OrderSuccessView } from './views/buyer/OrderSuccessView';
import { UserProfileView } from './views/buyer/UserProfileView';

// AI Views
import { VintexAiHubView } from './views/ai/VintexAiHubView';
import { LookBuilderView } from './views/ai/LookBuilderView';

// Seller Views
import { SellerDashboardView } from './views/seller/SellerDashboardView';
import { SellerProductsView } from './views/seller/SellerProductsView';
import { AddProductWizardView } from './views/seller/AddProductWizardView';
import { SellerSalesView } from './views/seller/SellerSalesView';
import { SellerNotificationsView } from './views/seller/SellerNotificationsView';

// Admin Views
import { AdminDashboardView } from './views/admin/AdminDashboardView';
import { AdminBrechosView } from './views/admin/AdminBrechosView';
import { AdminProductsView } from './views/admin/AdminProductsView';

const MainContent: React.FC = () => {
  const { activeView } = useApp();

  const renderView = () => {
    switch (activeView) {
      // Buyer Views
      case 'home':
        return <HomeView />;
      case 'explore':
        return <ExploreView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'brecho-detail':
        return <BrechoDetailView />;
      case 'favorites':
        return <FavoritesView />;
      case 'cart':
        return <CartView />;
      case 'checkout':
        return <CheckoutView />;
      case 'order-success':
        return <OrderSuccessView />;
      case 'user-profile':
        return <UserProfileView />;

      // AI Views
      case 'vintex-ai':
        return <VintexAiHubView />;
      case 'look-builder':
        return <LookBuilderView />;

      // Seller Views
      case 'seller-dashboard':
        return <SellerDashboardView />;
      case 'seller-products':
        return <SellerProductsView />;
      case 'seller-add-product':
        return <AddProductWizardView />;
      case 'seller-sales':
        return <SellerSalesView />;
      case 'seller-notifications':
        return <SellerNotificationsView />;

      // Admin Views
      case 'admin-dashboard':
        return <AdminDashboardView />;
      case 'admin-brechos':
        return <AdminBrechosView />;
      case 'admin-products':
        return <AdminProductsView />;

      default:
        return <HomeView />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1 }}>
        {renderView()}
      </main>
      
      {/* Footer */}
      <footer style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', padding: '2.5rem 0', marginTop: '3rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          <div>
            <strong style={{ color: 'var(--brand-emerald)', fontSize: '1.1rem' }}>Vintex</strong> — Marketplace de Moda Circular
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Recicle roupas, não ex.</div>
          </div>
          <div>
            © 2026 Vintex. Protótipo navegável de alta fidelidade para demonstração.
          </div>
        </div>
      </footer>

      <MobileNavigation />

      {/* Global Modals */}
      <ImageSearchModal />
      <VerifyBrechoModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
