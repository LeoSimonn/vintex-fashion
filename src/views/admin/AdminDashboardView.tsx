import React from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Store, Package, DollarSign, ShieldCheck, TrendingUp } from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const { brechos, setSelectedBrechoForVerify, setIsVerifyModalOpen, setActiveView } = useApp();

  const pendingVerification = brechos.filter(b => !b.isVerified);

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', padding: '0.3rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          <ShieldCheck size={16} />
          <span>Painel de Controle do Administrador Vintex</span>
        </div>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '0.2rem' }}>Visão Geral da Plataforma</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Métricas globais, moderação de brechós e controle de verificação.</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
        
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>TOTAL USUÁRIOS</span>
            <div style={{ background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', padding: '0.4rem', borderRadius: '10px' }}>
              <Users size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>3.842</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--brand-emerald)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.4rem' }}>
            <TrendingUp size={14} /> +240 novos este mês
          </div>
        </div>

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>BRECHÓS CADASTRADOS</span>
            <div style={{ background: 'var(--brand-violet-light)', color: 'var(--brand-violet)', padding: '0.4rem', borderRadius: '10px' }}>
              <Store size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>187</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Em 14 cidades brasileiras</div>
        </div>

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>PRODUTOS ATIVOS</span>
            <div style={{ background: 'rgba(245,158,11,0.15)', color: 'var(--brand-amber)', padding: '0.4rem', borderRadius: '10px' }}>
              <Package size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>4.920</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Itens anunciados no catálogo</div>
        </div>

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>VOLUME DE VENDAS (GMV)</span>
            <div style={{ background: 'rgba(59,130,246,0.15)', color: '#3b82f6', padding: '0.4rem', borderRadius: '10px' }}>
              <DollarSign size={20} />
            </div>
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>R$ 89.400</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--brand-emerald)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.4rem' }}>
            <TrendingUp size={14} /> +32% crescimento mensal
          </div>
        </div>

      </div>

      {/* Grid: Pending Seals Verification Queue + Platform Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem' }}>
        
        {/* Pending Verification Requests Card */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Solicitações de Selo "Confiável"</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Brechós aguardando auditoria de documentação</p>
            </div>
            <button className="btn-sm btn-outline" onClick={() => setActiveView('admin-brechos')}>
              Ver todos os brechós
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {pendingVerification.map(b => (
              <div key={b.id} style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <img src={b.avatar} alt="" style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{b.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{b.location} • {b.salesCount} vendas realizadas</div>
                  </div>
                </div>

                <button 
                  className="btn-sm btn-primary"
                  onClick={() => {
                    setSelectedBrechoForVerify(b);
                    setIsVerifyModalOpen(true);
                  }}
                >
                  Analisar Selo
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Log */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>Atividade Recente na Plataforma</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--brand-emerald)', marginTop: '6px' }} />
              <div>
                <div style={{ fontWeight: 600 }}>Novo brechó "Achadinhos da Isa" cadastrado</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Há 15 minutos • Florianópolis, SC</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--brand-amber)', marginTop: '6px' }} />
              <div>
                <div style={{ fontWeight: 600 }}>Solicitação de selo enviada por Brechó Porto Bellus</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Há 1 hora • Belo Horizonte, MG</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--brand-rose)', marginTop: '6px' }} />
              <div>
                <div style={{ fontWeight: 600 }}>Produto denunciado por possível duplicidade de imagem</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Há 3 horas • Moderação pendente</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
