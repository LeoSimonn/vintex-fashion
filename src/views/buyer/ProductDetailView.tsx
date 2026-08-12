import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  MapPin, 
  ArrowLeft, 
  Store
} from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const { 
    products, 
    selectedProductId, 
    setActiveView, 
    addToCart, 
    isFavorite, 
    toggleFavorite,
    viewBrecho 
  } = useApp();

  const product = products.find(p => p.id === selectedProductId) || products[0];
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const fav = isFavorite(product.id);

  const handleBuyNow = () => {
    addToCart(product);
    setActiveView('checkout');
  };

  return (
    <div className="container" style={{ padding: '2rem 1.25rem 4rem 1.25rem' }}>
      
      {/* Back Button */}
      <button 
        className="btn-sm btn-secondary" 
        onClick={() => setActiveView('explore')}
        style={{ marginBottom: '1.5rem', gap: '0.4rem' }}
      >
        <ArrowLeft size={16} />
        Voltar para a busca
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
        
        {/* Gallery Column */}
        <div>
          <div style={{ position: 'relative', width: '100%', paddingTop: '120%', borderRadius: '20px', overflow: 'hidden', background: 'var(--bg-secondary)', marginBottom: '1rem', border: '1px solid var(--border-color)' }}>
            <img 
              src={product.images[selectedImgIndex] || product.images[0]} 
              alt={product.name} 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <button 
              className={`product-fav-btn ${fav ? 'active' : ''}`}
              onClick={() => toggleFavorite(product.id)}
              style={{ top: '16px', right: '16px', width: '44px', height: '44px' }}
            >
              <Heart size={22} fill={fav ? 'currentColor' : 'none'} />
            </button>
          </div>

          {product.images.length > 1 && (
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {product.images.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedImgIndex(idx)}
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: selectedImgIndex === idx ? '2px solid var(--brand-emerald)' : '1px solid var(--border-color)',
                    opacity: selectedImgIndex === idx ? 1 : 0.65,
                    transition: 'all 0.2s ease'
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info & Purchase Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span className="badge-badge" style={{ background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', padding: '0.25rem 0.65rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 700 }}>
                {product.condition}
              </span>
              <span style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', padding: '0.25rem 0.65rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600 }}>
                {product.category}
              </span>
            </div>

            <h1 style={{ fontSize: '2rem', lineHeight: 1.2, marginBottom: '0.75rem' }}>{product.name}</h1>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--brand-emerald)' }}>
                R$ {product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                  R$ {product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Key Specifications Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', background: 'var(--bg-card)', padding: '1rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Tamanho</span>
              <span style={{ fontWeight: 700, fontSize: '1rem' }}>{product.size}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Marca</span>
              <span style={{ fontWeight: 700, fontSize: '1rem' }}>{product.brand}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Cor</span>
              <span style={{ fontWeight: 700, fontSize: '1rem' }}>{product.color}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Localização</span>
              <span style={{ fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <MapPin size={14} /> {product.location.split(',')[0]}
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '0.9rem', fontSize: '1.05rem' }}
              onClick={handleBuyNow}
            >
              Comprar agora
            </button>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button 
                className="btn btn-secondary" 
                style={{ flex: 1 }}
                onClick={() => addToCart(product)}
              >
                <ShoppingBag size={18} />
                Adicionar ao carrinho
              </button>

              <button 
                className={`btn ${fav ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => toggleFavorite(product.id)}
              >
                <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          {/* Description */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
            <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Sobre a peça</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
              {product.description}
            </p>
          </div>

          {/* Seller Card */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.2rem' }}>
                {product.brechoName.charAt(0)}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '1rem' }}>
                  <span>{product.brechoName}</span>
                  {product.isVerifiedBrecho && (
                    <span className="verified-check" title="Vendedor Confiável">✓</span>
                  )}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  ★ 4.8 de avaliação • {product.location}
                </div>
              </div>
            </div>

            <button 
              className="btn-sm btn-outline"
              onClick={() => viewBrecho(product.brechoId)}
            >
              <Store size={14} />
              Ver brechó
            </button>
          </div>

          {/* Vintex AI Suggestion Card */}
          <div style={{ background: 'linear-gradient(135deg, var(--brand-violet-light) 0%, rgba(139,92,246,0.05) 100%)', border: '1px solid var(--brand-violet)', borderRadius: '16px', padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ background: 'var(--brand-violet)', color: '#fff', padding: '0.5rem', borderRadius: '12px' }}>
                <Sparkles size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                  Vintex IA Outfit Match
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Quer saber como combinar essa peça no seu estilo?
                </div>
              </div>
            </div>

            <button 
              className="btn-sm btn-violet"
              onClick={() => setActiveView('look-builder')}
            >
              Montar um look
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
