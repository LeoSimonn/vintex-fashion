import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Package, Heart, Store, Settings, CheckCircle2, Truck } from 'lucide-react';

export const UserProfileView: React.FC = () => {
  const { orders, favorites, brechos, followedBrechos, setActiveView, viewBrecho } = useApp();
  const [tab, setTab] = useState<'orders' | 'followed' | 'preferences'>('orders');

  const followedList = brechos.filter(b => followedBrechos.includes(b.id));

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      
      {/* Header Profile Info */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '1.75rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" 
          alt="Isadora Eggers" 
          style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--brand-emerald)' }} 
        />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
            <h1 style={{ fontSize: '1.6rem' }}>Isadora Eggers</h1>
            <span style={{ background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', padding: '0.15rem 0.6rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700 }}>
              Compradora Frequente
            </span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Porto Alegre, RS • Membro desde 2024 • 14 peças garimpadas
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setActiveView('favorites')}>
            <Heart size={16} color="var(--brand-rose)" fill="var(--brand-rose)" />
            {favorites.length} Favoritos
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <button 
          className={`btn-sm ${tab === 'orders' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('orders')}
        >
          <Package size={16} />
          Meus Pedidos ({orders.length})
        </button>

        <button 
          className={`btn-sm ${tab === 'followed' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('followed')}
        >
          <Store size={16} />
          Brechós Seguidos ({followedList.length})
        </button>

        <button 
          className={`btn-sm ${tab === 'preferences' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setTab('preferences')}
        >
          <Settings size={16} />
          Preferências de Estilo
        </button>
      </div>

      {/* TAB 1: PEDIDOS */}
      {tab === 'orders' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {orders.map(order => (
            <div key={order.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-subtle)', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>Pedido {order.code}</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: '0.75rem' }}>Realizado em {order.date}</span>
                </div>
                <span style={{ background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', padding: '0.3rem 0.85rem', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 700 }}>
                  Status: {order.status}
                </span>
              </div>

              {/* Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                {order.items.map(item => (
                  <div key={item.product.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img src={item.product.images[0]} alt="" style={{ width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>{item.product.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Brechó: {item.product.brechoName} • Tamanho {item.product.size}
                      </div>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--brand-emerald)' }}>
                      R$ {item.product.price.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress Steps */}
              <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontSize: '0.8rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--brand-emerald)', fontWeight: 700 }}>
                  <CheckCircle2 size={16} /> Pedido Confirmado
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: order.status !== 'Novo pedido' ? 'var(--brand-emerald)' : 'var(--text-muted)', fontWeight: 700 }}>
                  <Package size={16} /> Preparando no Brechó
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: order.status === 'Enviado' || order.status === 'Finalizado' ? 'var(--brand-emerald)' : 'var(--text-muted)', fontWeight: 700 }}>
                  <Truck size={16} /> Em Transporte
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: BRECHÓS SEGUIDOS */}
      {tab === 'followed' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {followedList.map(b => (
            <div key={b.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '18px', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img src={b.avatar} alt={b.name} style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.1rem' }}>{b.name}</h4>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.location}</div>
              </div>
              <button className="btn-sm btn-outline" onClick={() => viewBrecho(b.id)}>
                Ver Loja
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: PREFERÊNCIAS */}
      {tab === 'preferences' && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.75rem', maxWidth: '600px' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Estilos de Moda Preferidos</h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {['Vintage anos 90', 'Y2K', 'Streetwear Oversized', 'Casual Chic', 'Jeans Rígido'].map(tag => (
              <span key={tag} style={{ background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', padding: '0.4rem 0.9rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 700 }}>
                ✓ {tag}
              </span>
            ))}
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            A Vintex IA utiliza essas preferências para sugerir novos garimpos diretamente no seu feed.
          </p>
        </div>
      )}

    </div>
  );
};
