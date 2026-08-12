import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShoppingBag, 
  Heart, 
  Sparkles, 
  Sun, 
  Moon, 
  User, 
  Store, 
  Grid,
  Home
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    userRole, 
    setUserRole, 
    activeView, 
    setActiveView, 
    theme, 
    toggleTheme, 
    cart, 
    favorites 
  } = useApp();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Persistent Role Switcher Bar */}
      <div className="role-banner">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={16} />
            <span><strong>Modo Demonstração:</strong> Escolha o perfil da experiência</span>
          </div>
          <div className="role-pills">
            <button
              className={`role-pill-btn ${userRole === 'buyer' ? 'active' : ''}`}
              onClick={() => setUserRole('buyer')}
            >
              🛍️ Comprador
            </button>
            <button
              className={`role-pill-btn ${userRole === 'seller' ? 'active' : ''}`}
              onClick={() => setUserRole('seller')}
            >
              🏪 Vendedor (Brechó)
            </button>
            <button
              className={`role-pill-btn ${userRole === 'admin' ? 'active' : ''}`}
              onClick={() => setUserRole('admin')}
            >
              🛡️ Admin Vintex
            </button>
          </div>
        </div>
      </div>

      {/* Main Glass Header */}
      <header className="header-sticky">
        <div className="container header-content">
          {/* Brand Logo with Alternative Butterfly Graphic */}
          <div 
            style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer' }}
            onClick={() => {
              if (userRole === 'buyer') setActiveView('home');
              else if (userRole === 'seller') setActiveView('seller-dashboard');
              else setActiveView('admin-dashboard');
            }}
          >
            <div className="logo-butterfly-badge">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 12c-2.5-3.5-7-4-9-1.5s-1.5 7 2 7.5c3.5.5 6.5-2.5 7-6" />
                <path d="M12 12c2.5-3.5 7-4 9-1.5s1.5 7-2 7.5c-3.5.5-6.5-2.5-7-6" />
                <path d="M12 12c-2.5 3.5-7 4-9 1.5s-1.5-7 2-7.5c3.5-.5 6.5 2.5 7 6" />
                <path d="M12 12c2.5 3.5 7 4 9 1.5s1.5-7-2-7.5c-3.5-.5-6.5 2.5-7 6" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <div>
              <div className="logo-brand">
                Vintex
                <span style={{ color: 'var(--brand-pink)', fontSize: '1.4rem', marginLeft: '2px' }}>.</span>
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--brand-pink)', fontWeight: 700, marginTop: '-4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Recicle roupas, não ex.
              </div>
            </div>
          </div>

          {/* Role Specific Desktop Navigation */}
          {userRole === 'buyer' && (
            <nav className="nav-links-desktop">
              <button 
                className={`nav-item ${activeView === 'home' ? 'active' : ''}`}
                onClick={() => setActiveView('home')}
              >
                <Home size={18} />
                Início
              </button>
              <button 
                className={`nav-item ${activeView === 'explore' ? 'active' : ''}`}
                onClick={() => setActiveView('explore')}
              >
                <Grid size={18} />
                Explorar
              </button>
              <button 
                className={`nav-item ${activeView === 'brecho-detail' ? 'active' : ''}`}
                onClick={() => setActiveView('brecho-detail')}
              >
                <Store size={18} />
                Brechós
              </button>
              <button 
                className={`nav-item ${activeView === 'vintex-ai' || activeView === 'look-builder' ? 'active' : ''}`}
                onClick={() => setActiveView('vintex-ai')}
                style={{ color: 'var(--brand-pink)', fontWeight: 800 }}
              >
                <Sparkles size={18} />
                Vintex IA
              </button>
              <button 
                className={`nav-item ${activeView === 'favorites' ? 'active' : ''}`}
                onClick={() => setActiveView('favorites')}
              >
                <Heart size={18} />
                Favoritos
                {favorites.length > 0 && <span className="badge-count">{favorites.length}</span>}
              </button>
            </nav>
          )}

          {userRole === 'seller' && (
            <nav className="nav-links-desktop">
              <button 
                className={`nav-item ${activeView === 'seller-dashboard' ? 'active' : ''}`}
                onClick={() => setActiveView('seller-dashboard')}
              >
                Visão Geral
              </button>
              <button 
                className={`nav-item ${activeView === 'seller-products' ? 'active' : ''}`}
                onClick={() => setActiveView('seller-products')}
              >
                Produtos
              </button>
              <button 
                className={`nav-item ${activeView === 'seller-add-product' ? 'active' : ''}`}
                onClick={() => setActiveView('seller-add-product')}
              >
                + Adicionar Peça
              </button>
              <button 
                className={`nav-item ${activeView === 'seller-sales' ? 'active' : ''}`}
                onClick={() => setActiveView('seller-sales')}
              >
                Vendas & Pedidos
              </button>
              <button 
                className={`nav-item ${activeView === 'seller-notifications' ? 'active' : ''}`}
                onClick={() => setActiveView('seller-notifications')}
              >
                Notificações
              </button>
            </nav>
          )}

          {userRole === 'admin' && (
            <nav className="nav-links-desktop">
              <button 
                className={`nav-item ${activeView === 'admin-dashboard' ? 'active' : ''}`}
                onClick={() => setActiveView('admin-dashboard')}
              >
                Visão Geral
              </button>
              <button 
                className={`nav-item ${activeView === 'admin-brechos' ? 'active' : ''}`}
                onClick={() => setActiveView('admin-brechos')}
              >
                Gestão de Brechós
              </button>
              <button 
                className={`nav-item ${activeView === 'admin-products' ? 'active' : ''}`}
                onClick={() => setActiveView('admin-products')}
              >
                Moderação de Produtos
              </button>
            </nav>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button 
              className="btn-icon"
              onClick={toggleTheme}
              title={`Alternar para modo ${theme === 'light' ? 'Escuro' : 'Claro'}`}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {userRole === 'buyer' && (
              <>
                <button 
                  className="btn-icon"
                  onClick={() => setActiveView('cart')}
                  style={{ position: 'relative' }}
                  title="Carrinho"
                >
                  <ShoppingBag size={20} />
                  {totalCartCount > 0 && (
                    <span 
                      className="badge-count" 
                      style={{ position: 'absolute', top: '-4px', right: '-4px' }}
                    >
                      {totalCartCount}
                    </span>
                  )}
                </button>

                <button 
                  className="btn btn-primary"
                  onClick={() => setActiveView('user-profile')}
                >
                  <User size={18} />
                  <span>Perfil</span>
                </button>
              </>
            )}

            {userRole === 'seller' && (
              <button 
                className="btn btn-outline"
                onClick={() => {
                  setUserRole('buyer');
                  setActiveView('brecho-detail');
                }}
              >
                <Store size={18} />
                <span>Ver Loja</span>
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
};
