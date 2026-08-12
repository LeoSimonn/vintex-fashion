import React from 'react';
import { useApp } from '../../context/AppContext';

export const AdminBrechosView: React.FC = () => {
  const { brechos, setSelectedBrechoForVerify, setIsVerifyModalOpen } = useApp();

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Gestão de Brechós Parceiros</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Audite lojas, analise a reputação e gerencie a verificação "Confiável".</p>
      </div>

      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '1rem 1.25rem' }}>Brechó</th>
                <th style={{ padding: '1rem' }}>Localização</th>
                <th style={{ padding: '1rem' }}>Desempenho</th>
                <th style={{ padding: '1rem' }}>Selo Confiável</th>
                <th style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {brechos.map(b => (
                <tr key={b.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                      <img src={b.avatar} alt="" style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{b.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.followersCount} seguidores</div>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: '1rem' }}>{b.location}</td>

                  <td style={{ padding: '1rem' }}>
                    <div style={{ fontSize: '0.82rem' }}>
                      <div style={{ fontWeight: 700 }}>★ {b.rating} ({b.reviewCount})</div>
                      <div style={{ color: 'var(--text-muted)' }}>{b.salesCount} vendas realizadas</div>
                    </div>
                  </td>

                  <td style={{ padding: '1rem' }}>
                    <span 
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: '999px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        background: b.isVerified ? 'var(--brand-emerald-light)' : 'var(--bg-secondary)',
                        color: b.isVerified ? 'var(--brand-emerald)' : 'var(--text-muted)'
                      }}
                    >
                      {b.isVerified ? '✓ Confiável' : 'Pendente de Selo'}
                    </span>
                  </td>

                  <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                    <button 
                      className="btn-sm btn-outline"
                      onClick={() => {
                        setSelectedBrechoForVerify(b);
                        setIsVerifyModalOpen(true);
                      }}
                    >
                      Auditar Selo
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
