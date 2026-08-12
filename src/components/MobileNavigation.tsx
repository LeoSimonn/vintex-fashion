import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Grid, Heart, User, LayoutDashboard, PackagePlus } from 'lucide-react';

export const MobileNavigation: React.FC = () => {
  const { userRole, activeView, setActiveView, favorites } = useApp();

  if (userRole === 'seller') {
    return (
      <nav className="mobile-bottom-nav">
        <button 
          className={`mobile-nav-btn ${activeView === 'seller-dashboard' ? 'active' : ''}`}
          onClick={() => setActiveView('seller-dashboard')}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>

        <button 
          className={`mobile-nav-btn ${activeView === 'seller-products' ? 'active' : ''}`}
          onClick={() => setActiveView('seller-products')}
        >
          <Grid size={20} />
          <span>Produtos</span>
        </button>

        <button 
          className="mobile-vintex-fab"
          onClick={() => setActiveView('seller-add-product')}
          title="Novo Produto"
        >
          <PackagePlus size={24} />
        </button>

        <button 
          className={`mobile-nav-btn ${activeView === 'seller-sales' ? 'active' : ''}`}
          onClick={() => setActiveView('seller-sales')}
        >
          <User size={20} />
          <span>Vendas</span>
        </button>
      </nav>
    );
  }

  if (userRole === 'admin') {
    return (
      <nav className="mobile-bottom-nav">
        <button 
          className={`mobile-nav-btn ${activeView === 'admin-dashboard' ? 'active' : ''}`}
          onClick={() => setActiveView('admin-dashboard')}
        >
          <LayoutDashboard size={20} />
          <span>Visão Geral</span>
        </button>

        <button 
          className={`mobile-nav-btn ${activeView === 'admin-brechos' ? 'active' : ''}`}
          onClick={() => setActiveView('admin-brechos')}
        >
          <Grid size={20} />
          <span>Brechós</span>
        </button>
      </nav>
    );
  }

  // Buyer Navigation (Default)
  return (
    <nav className="mobile-bottom-nav">
      <button 
        className={`mobile-nav-btn ${activeView === 'home' ? 'active' : ''}`}
        onClick={() => setActiveView('home')}
      >
        <Home size={20} />
        <span>Início</span>
      </button>

      <button 
        className={`mobile-nav-btn ${activeView === 'explore' ? 'active' : ''}`}
        onClick={() => setActiveView('explore')}
      >
        <Grid size={20} />
        <span>Explorar</span>
      </button>

      {/* Central High Impact Vintex IA Butterfly Button */}
      <button 
        className="mobile-vintex-fab pulse-anim"
        onClick={() => setActiveView('vintex-ai')}
        title="Assistente Vintex IA"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 12c-2.5-3.5-7-4-9-1.5s-1.5 7 2 7.5c3.5.5 6.5-2.5 7-6" />
          <path d="M12 12c2.5-3.5 7-4 9-1.5s1.5 7-2 7.5c-3.5.5-6.5-2.5-7-6" />
          <path d="M12 12c-2.5 3.5-7 4-9 1.5s-1.5-7 2-7.5c3.5-.5 6.5 2.5 7 6" />
          <path d="M12 12c2.5 3.5 7 4 9 1.5s1.5-7-2-7.5c-3.5-.5-6.5 2.5-7 6" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      </button>

      <button 
        className={`mobile-nav-btn ${activeView === 'favorites' ? 'active' : ''}`}
        onClick={() => setActiveView('favorites')}
        style={{ position: 'relative' }}
      >
        <Heart size={20} />
        <span>Favoritos</span>
        {favorites.length > 0 && (
          <span 
            className="badge-count"
            style={{ position: 'absolute', top: '-2px', right: '12px', fontSize: '0.65rem' }}
          >
            {favorites.length}
          </span>
        )}
      </button>

      <button 
        className={`mobile-nav-btn ${activeView === 'user-profile' ? 'active' : ''}`}
        onClick={() => setActiveView('user-profile')}
      >
        <User size={20} />
        <span>Perfil</span>
      </button>
    </nav>
  );
};
