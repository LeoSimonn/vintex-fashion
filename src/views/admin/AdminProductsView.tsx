import React from 'react';
import { useApp } from '../../context/AppContext';

export const AdminProductsView: React.FC = () => {
  const { products, updateProductStatus } = useApp();

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Moderação de Anúncios</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Filtre conteúdos denunciados e garanta a qualidade do marketplace.</p>
      </div>

      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '1rem 1.25rem' }}>Produto</th>
                <th style={{ padding: '1rem' }}>Brechó Vendedor</th>
                <th style={{ padding: '1rem' }}>Preço</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>Ações de Moderação</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                      <img src={p.images[0]} alt="" style={{ width: '44px', height: '44px', borderRadius: '10px', objectFit: 'cover' }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{p.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{p.category} • Tamanho {p.size}</div>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: '1rem', fontWeight: 600 }}>{p.brechoName}</td>

                  <td style={{ padding: '1rem', fontWeight: 800, color: 'var(--brand-emerald)' }}>
                    R$ {p.price.toFixed(2)}
                  </td>

                  <td style={{ padding: '1rem' }}>
                    <span style={{ padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700, background: p.status === 'active' ? 'var(--brand-emerald-light)' : 'rgba(245,158,11,0.15)', color: p.status === 'active' ? 'var(--brand-emerald)' : 'var(--brand-amber)' }}>
                      {p.status}
                    </span>
                  </td>

                  <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                    <button 
                      className="btn-sm btn-secondary"
                      onClick={() => updateProductStatus(p.id, p.status === 'active' ? 'paused' : 'active')}
                    >
                      {p.status === 'active' ? 'Pausar Anúncio' : 'Reativar Anúncio'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
