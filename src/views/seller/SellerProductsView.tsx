import React from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Eye, Heart, Edit2, PauseCircle, PlayCircle } from 'lucide-react';

export const SellerProductsView: React.FC = () => {
  const { products, updateProductStatus, updateProductPrice, setActiveView } = useApp();

  const brechoProducts = products.filter(p => p.brechoId === 'b1');

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Gestão de Estoque</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Gerencie o status, preço e visibilidade dos seus anúncios no Brechó Aurora.
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => setActiveView('seller-add-product')}>
          <Plus size={18} />
          Cadastrar Nova Peça
        </button>
      </div>

      {/* Table Card */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '1rem 1.25rem' }}>Produto</th>
                <th style={{ padding: '1rem' }}>Tamanho</th>
                <th style={{ padding: '1rem' }}>Preço</th>
                <th style={{ padding: '1rem' }}>Engajamento</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {brechoProducts.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                      <img src={p.images[0]} alt="" style={{ width: '46px', height: '46px', borderRadius: '10px', objectFit: 'cover' }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{p.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{p.category} • {p.condition}</div>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: '1rem', fontWeight: 600 }}>{p.size}</td>

                  <td style={{ padding: '1rem', fontWeight: 800, color: 'var(--brand-emerald)' }}>
                    R$ {p.price.toFixed(2)}
                  </td>

                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Eye size={14} /> {p.views}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Heart size={14} color="var(--brand-rose)" fill="var(--brand-rose)" /> {p.likes}</span>
                    </div>
                  </td>

                  <td style={{ padding: '1rem' }}>
                    <span 
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: '999px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        background: p.status === 'active' ? 'var(--brand-emerald-light)' : p.status === 'paused' ? 'rgba(245,158,11,0.15)' : 'var(--bg-secondary)',
                        color: p.status === 'active' ? 'var(--brand-emerald)' : p.status === 'paused' ? 'var(--brand-amber)' : 'var(--text-muted)'
                      }}
                    >
                      {p.status === 'active' ? 'Ativo' : p.status === 'paused' ? 'Pausado' : 'Vendido'}
                    </span>
                  </td>

                  <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                      <button 
                        className="btn-icon" 
                        style={{ width: '32px', height: '32px' }}
                        onClick={() => {
                          const newP = prompt('Novo preço da peça:', p.price.toString());
                          if (newP && !isNaN(Number(newP))) {
                            updateProductPrice(p.id, Number(newP));
                          }
                        }}
                        title="Alterar preço"
                      >
                        <Edit2 size={14} />
                      </button>

                      <button 
                        className="btn-icon" 
                        style={{ width: '32px', height: '32px' }}
                        onClick={() => updateProductStatus(p.id, p.status === 'active' ? 'paused' : 'active')}
                        title={p.status === 'active' ? 'Pausar anúncio' : 'Ativar anúncio'}
                      >
                        {p.status === 'active' ? <PauseCircle size={14} /> : <PlayCircle size={14} />}
                      </button>
                    </div>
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
