import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/ProductCard';
import { MapPin, Star, ShoppingBag, Users, Check, ArrowLeft } from 'lucide-react';

export const BrechoDetailView: React.FC = () => {
  const { 
    brechos, 
    selectedBrechoId, 
    products, 
    setActiveView, 
    isFollowingBrecho, 
    toggleFollowBrecho 
  } = useApp();

  const brecho = brechos.find(b => b.id === selectedBrechoId) || brechos[0];
  const following = isFollowingBrecho(brecho.id);

  const [sortOption, setSortOption] = useState<'all' | 'newest' | 'price-low' | 'price-high'>('all');

  const brechoProducts = products.filter(p => p.brechoId === brecho.id);

  const sortedProducts = [...brechoProducts].sort((a, b) => {
    if (sortOption === 'price-low') return a.price - b.price;
    if (sortOption === 'price-high') return b.price - a.price;
    return 0;
  });

  return (
    <div>
      {/* Banner */}
      <div style={{ position: 'relative', width: '100%', height: '240px', background: 'var(--bg-secondary)' }}>
        <img src={brecho.banner} alt={brecho.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: '1rem', left: '1.25rem' }}>
          <button 
            className="btn-sm" 
            onClick={() => setActiveView('home')}
            style={{ background: 'rgba(0,0,0,0.6)', color: '#fff', backdropFilter: 'blur(6px)' }}
          >
            <ArrowLeft size={16} />
            Voltar
          </button>
        </div>
      </div>

      {/* Profile Header Bar */}
      <div className="container" style={{ marginTop: '-50px', marginBottom: '2.5rem', position: 'relative' }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '1.75rem', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
              <img 
                src={brecho.avatar} 
                alt={brecho.name} 
                style={{ width: '90px', height: '90px', borderRadius: '50%', border: '4px solid var(--bg-card)', objectFit: 'cover', boxShadow: 'var(--shadow-sm)' }} 
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <h1 style={{ fontSize: '1.75rem' }}>{brecho.name}</h1>
                  {brecho.isVerified && (
                    <span className="verified-check" title="Brechó Confiável Verificado" style={{ width: '22px', height: '22px', fontSize: '0.8rem' }}>
                      ✓
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.88rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14} /> {brecho.location}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Star size={14} fill="var(--brand-amber)" color="var(--brand-amber)" /> {brecho.rating} ({brecho.reviewCount} avaliações)</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><ShoppingBag size={14} /> {brecho.salesCount} vendas</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Users size={14} /> {brecho.followersCount} seguidores</span>
                </div>
              </div>
            </div>

            <button 
              className={`btn ${following ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => toggleFollowBrecho(brecho.id)}
              style={{ padding: '0.75rem 1.8rem' }}
            >
              {following ? (
                <>
                  <Check size={18} />
                  Seguindo Brechó
                </>
              ) : (
                '+ Seguir Brechó'
              )}
            </button>
          </div>

          <p style={{ marginTop: '1.25rem', fontSize: '0.95rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', maxWidth: '800px' }}>
            {brecho.bio}
          </p>
        </div>
      </div>

      {/* Catalog & Products */}
      <div className="container" style={{ paddingBottom: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.4rem' }}>Garimpos Disponíveis ({sortedProducts.length})</h2>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              className={`btn-sm ${sortOption === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSortOption('all')}
            >
              Todos
            </button>
            <button 
              className={`btn-sm ${sortOption === 'price-low' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSortOption('price-low')}
            >
              Menor Preço
            </button>
            <button 
              className={`btn-sm ${sortOption === 'price-high' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSortOption('price-high')}
            >
              Maior Preço
            </button>
          </div>
        </div>

        {sortedProducts.length > 0 ? (
          <div className="product-grid">
            {sortedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-card)', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)' }}>Este brechó ainda não possui produtos ativos no momento.</p>
          </div>
        )}
      </div>
    </div>
  );
};
