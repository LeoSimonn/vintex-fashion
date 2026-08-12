import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/ProductCard';
import { Heart, Sparkles } from 'lucide-react';

export const FavoritesView: React.FC = () => {
  const { products, favorites, setActiveView } = useApp();

  const favProducts = products.filter(p => favorites.includes(p.id));
  const recommended = products.filter(p => !favorites.includes(p.id)).slice(0, 4);

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
          <Heart size={28} color="var(--brand-rose)" fill="var(--brand-rose)" />
          <h1 style={{ fontSize: '2rem' }}>Seus Garimpos Favoritos</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>
          {favProducts.length > 0
            ? `Você tem ${favProducts.length} peças salvas na sua lista de desejos.`
            : 'Nenhum crush fashion por aqui ainda.'}
        </p>
      </div>

      {favProducts.length > 0 ? (
        <div className="product-grid" style={{ marginBottom: '4rem' }}>
          {favProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: '24px', border: '1px solid var(--border-color)', marginBottom: '4rem' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>💔</div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Sua lista de favoritos está vazia</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
            Navegue pelo feed ou busque por peças vintage para favoritar seus achados.
          </p>
          <button className="btn btn-primary" onClick={() => setActiveView('explore')}>
            Explorar Garimpos
          </button>
        </div>
      )}

      {/* Recommended Section: "Talvez você também goste" */}
      {recommended.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Sparkles size={20} color="var(--brand-violet)" />
            <h2 style={{ fontSize: '1.4rem' }}>Talvez você também goste</h2>
          </div>
          <div className="product-grid">
            {recommended.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
