import React from 'react';
import { useApp } from '../../context/AppContext';
import { DollarSign, Package, Heart, ShoppingBag, Eye, Plus, TrendingUp } from 'lucide-react';

export const SellerDashboardView: React.FC = () => {
  const { products, setActiveView } = useApp();

  const brechoProducts = products.filter(p => p.brechoId === 'b1');
  const activeCount = brechoProducts.filter(p => p.status === 'active').length;
  const totalLikes = brechoProducts.reduce((sum, p) => sum + p.likes, 0);

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '0.2rem' }}>Olá, Isadora 👋</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Veja o desempenho do Brechó Aurora hoje.
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => setActiveView('seller-add-product')}>
          <Plus size={18} />
          Anunciar Nova Peça
        </button>
      </div>

      {/* 4 Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
        
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>VENDAS TOTAIS</span>
            <div style={{ background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', padding: '0.4rem', borderRadius: '10px' }}>
              <DollarSign size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>R$ 2.840,00</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--brand-emerald)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.4rem' }}>
            <TrendingUp size={14} /> +18.4% este mês
          </div>
        </div>

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>PRODUTOS ATIVOS</span>
            <div style={{ background: 'var(--brand-violet-light)', color: 'var(--brand-violet)', padding: '0.4rem', borderRadius: '10px' }}>
              <Package size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>{activeCount}</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Estoque em Porto Alegre</div>
        </div>

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>CURTIDAS</span>
            <div style={{ background: 'rgba(244,63,94,0.15)', color: 'var(--brand-rose)', padding: '0.4rem', borderRadius: '10px' }}>
              <Heart size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>{totalLikes}</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--brand-rose)', fontWeight: 600, marginTop: '0.4rem' }}>Interações dos compradores</div>
        </div>

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>PEDIDOS</span>
            <div style={{ background: 'rgba(245,158,11,0.15)', color: 'var(--brand-amber)', padding: '0.4rem', borderRadius: '10px' }}>
              <ShoppingBag size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>12</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Pedidos concluídos com sucesso</div>
        </div>

      </div>

      {/* Grid: Sales Chart + Top Viewed Products */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem' }}>
        
        {/* Sales Chart Box */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>Vendas nos últimos 30 dias</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Volume acumulado semanal</p>
          
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
            {[
              { week: 'Sem 1', amount: 480, height: '40%' },
              { week: 'Sem 2', amount: 720, height: '60%' },
              { week: 'Sem 3', amount: 610, height: '52%' },
              { week: 'Sem 4', amount: 1030, height: '90%' }
            ].map((bar, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-emerald)', marginBottom: '0.4rem' }}>R$ {bar.amount}</div>
                <div style={{ width: '100%', height: bar.height, background: 'linear-gradient(180deg, var(--brand-emerald), #047857)', borderRadius: '8px 8px 0 0' }} />
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{bar.week}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Viewed Products List */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>Produtos mais visualizados</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {brechoProducts.slice(0, 3).map(p => (
              <div key={p.id} style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                <img src={p.images[0]} alt="" style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }} />
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--brand-emerald)', fontWeight: 700 }}>R$ {p.price.toFixed(2)}</div>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <Eye size={14} /> {p.views} views
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
