import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/ProductCard';
import { Sparkles, ArrowRight, Store, MapPin } from 'lucide-react';

export const HomeView: React.FC = () => {
  const { 
    products, 
    brechos, 
    setActiveView, 
    setIsImageSearchOpen, 
    viewBrecho,
    isFollowingBrecho,
    toggleFollowBrecho
  } = useApp();

  const recommended = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);
  const under50 = products.filter(p => p.price <= 50).slice(0, 4);
  const featuredBrechos = brechos.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-wrapper">
        <div className="container hero-grid">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--brand-pink-light)', color: 'var(--brand-pink)', padding: '0.4rem 0.95rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 800, marginBottom: '1.25rem', border: '1px solid rgba(255,42,133,0.3)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 12c-2.5-3.5-7-4-9-1.5s-1.5 7 2 7.5c3.5.5 6.5-2.5 7-6" />
                <path d="M12 12c2.5-3.5 7-4 9-1.5s1.5 7-2 7.5c-3.5.5-6.5-2.5-7-6" />
                <path d="M12 12c-2.5 3.5-7 4-9 1.5s-1.5-7 2-7.5c3.5-.5 6.5 2.5 7 6" />
                <path d="M12 12c2.5 3.5 7 4 9 1.5s1.5-7-2-7.5c-3.5-.5-6.5 2.5-7 6" />
              </svg>
              <span>Brechó & Moda Alternative Vintage</span>
            </div>

            <h1 className="hero-title">
              Recicle roupas, <span>não ex.</span>
            </h1>

            <p className="hero-subtitle">
              Encontre peças únicas com estética Y2K e streetwear, descubra brechós autênticos e dê uma nova história para garimpos incríveis.
            </p>

            <div className="hero-actions">
              <button 
                className="btn btn-primary"
                onClick={() => setActiveView('explore')}
                style={{ padding: '0.85rem 1.8rem', fontSize: '1.05rem' }}
              >
                Explorar peças
                <ArrowRight size={20} />
              </button>

              <button 
                className="btn btn-secondary"
                onClick={() => setActiveView('brecho-detail')}
                style={{ padding: '0.85rem 1.6rem', fontSize: '1rem' }}
              >
                <Store size={18} />
                Conhecer brechós
              </button>

              <button 
                className="btn btn-violet"
                onClick={() => setIsImageSearchOpen(true)}
                title="Buscar roupas parecidas por foto"
                style={{ padding: '0.85rem 1.25rem' }}
              >
                <Sparkles size={18} />
                Buscar por Imagem
              </button>
            </div>
          </div>

          <div className="hero-visual-card">
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000" 
              alt="Moda Vintex Alternative" 
              className="hero-visual-img" 
            />
            <div className="hero-floating-tag">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ background: 'var(--brand-pink)', color: '#fff', padding: '0.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-glow)' }}>
                  <Sparkles size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>Combinação Vintex IA</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Outfit sugerido no seu estilo</div>
                </div>
              </div>
              <button 
                className="btn-sm btn-outline"
                onClick={() => setActiveView('look-builder')}
              >
                Testar Look
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem', paddingBottom: '3rem' }}>
        
        {/* Recomendados */}
        <section>
          <div className="section-header">
            <div>
              <h2 className="section-title">Recomendados para você</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Curadoria de peças Y2K, vintage e streetwear</p>
            </div>
            <button className="section-link" onClick={() => setActiveView('explore')}>
              Ver todos <ArrowRight size={16} />
            </button>
          </div>

          <div className="product-grid">
            {recommended.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Acabaram de Chegar */}
        <section>
          <div className="section-header">
            <div>
              <h2 className="section-title">Acabaram de chegar</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Garimpos publicados nas últimas horas</p>
            </div>
            <button className="section-link" onClick={() => setActiveView('explore')}>
              Ver novidades <ArrowRight size={16} />
            </button>
          </div>

          <div className="product-grid">
            {newArrivals.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Banner Vintex IA Assistant em Tom Magenta & Chocolate */}
        <section style={{ background: 'linear-gradient(135deg, var(--brand-berry-dark) 0%, var(--brand-chocolate) 100%)', border: '1px solid var(--brand-pink)', borderRadius: '24px', padding: '2.5rem 2rem', color: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', boxShadow: 'var(--shadow-lg)' }}>
          <div style={{ maxWidth: '580px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,42,133,0.25)', border: '1px solid var(--brand-pink)', padding: '0.3rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.75rem', color: '#ff3b94' }}>
              <Sparkles size={16} />
              <span>Personal Stylist Inteligente</span>
            </div>
            <h2 style={{ fontSize: '2.1rem', marginBottom: '0.5rem', color: '#fff', fontFamily: 'Syne, sans-serif' }}>Não sabe o que vestir hoje?</h2>
            <p style={{ opacity: 0.9, fontSize: '1rem', lineHeight: 1.5 }}>
              Deixe a Vintex IA montar um look alternativo completo unindo 4 peças exclusivas de brechós locais.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button 
              className="btn"
              onClick={() => setActiveView('vintex-ai')}
              style={{ background: 'var(--brand-pink)', color: '#ffffff', fontWeight: 800, boxShadow: 'var(--shadow-glow)' }}
            >
              <Sparkles size={18} />
              Conversar com a Vintex
            </button>
            <button 
              className="btn"
              onClick={() => setActiveView('look-builder')}
              style={{ background: 'rgba(255,255,255,0.1)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.3)' }}
            >
              Montar Look
            </button>
          </div>
        </section>

        {/* Achadinhos até R$ 50 */}
        <section>
          <div className="section-header">
            <div>
              <h2 className="section-title">Achadinhos por até R$ 50</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Garimpos acessíveis e autênticos</p>
            </div>
            <button className="section-link" onClick={() => setActiveView('explore')}>
              Ver pechinchas <ArrowRight size={16} />
            </button>
          </div>

          <div className="product-grid">
            {under50.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Brechós em Destaque */}
        <section>
          <div className="section-header">
            <div>
              <h2 className="section-title">Brechós em destaque</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Curadoria confiável perto de você</p>
            </div>
            <button className="section-link" onClick={() => setActiveView('brecho-detail')}>
              Explorar brechós <ArrowRight size={16} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {featuredBrechos.map(b => {
              const following = isFollowingBrecho(b.id);
              return (
                <div 
                  key={b.id} 
                  style={{ 
                    background: 'var(--bg-card)', 
                    border: '1px solid var(--border-color)', 
                    borderRadius: '20px', 
                    overflow: 'hidden',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <img src={b.banner} alt={b.name} style={{ width: '100%', height: '110px', objectFit: 'cover' }} />
                  <div style={{ padding: '1.25rem', marginTop: '-35px', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.75rem' }}>
                      <img src={b.avatar} alt={b.name} style={{ width: '64px', height: '64px', borderRadius: '50%', border: '3px solid var(--bg-card)', objectFit: 'cover' }} />
                      <button 
                        className={`btn-sm ${following ? 'btn-secondary' : 'btn-outline'}`}
                        onClick={() => toggleFollowBrecho(b.id)}
                      >
                        {following ? 'Seguindo' : '+ Seguir'}
                      </button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.25rem' }}>
                      <h3 style={{ fontSize: '1.15rem' }}>{b.name}</h3>
                      {b.isVerified && (
                        <span className="verified-check" title="Brechó Confiável Verificado">
                          ✓
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={12} /> {b.location}</span>
                      <span>★ {b.rating} ({b.reviewCount})</span>
                      <span>{b.salesCount} vendas</span>
                    </div>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '1rem' }}>
                      {b.bio}
                    </p>

                    <button 
                      className="btn btn-secondary btn-sm"
                      style={{ width: '100%' }}
                      onClick={() => viewBrecho(b.id)}
                    >
                      Ver produtos do brechó
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
};
