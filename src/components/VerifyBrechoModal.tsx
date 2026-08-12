import React from 'react';
import { useApp } from '../context/AppContext';
import { X, ShieldCheck, Check, Ban, MapPin, Star, ShoppingBag } from 'lucide-react';

export const VerifyBrechoModal: React.FC = () => {
  const { 
    isVerifyModalOpen, 
    setIsVerifyModalOpen, 
    selectedBrechoForVerify, 
    verifyBrecho 
  } = useApp();

  if (!isVerifyModalOpen || !selectedBrechoForVerify) return null;

  const brecho = selectedBrechoForVerify;

  const handleApprove = () => {
    verifyBrecho(brecho.id, true);
    setIsVerifyModalOpen(false);
  };

  const handleReject = () => {
    verifyBrecho(brecho.id, false);
    setIsVerifyModalOpen(false);
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsVerifyModalOpen(false)}>
      <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '540px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ background: 'var(--brand-emerald-light)', padding: '0.4rem', borderRadius: '10px', color: 'var(--brand-emerald)' }}>
              <ShieldCheck size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem' }}>Análise de Selo "Confiável"</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Moderação Administrativa Vintex
              </p>
            </div>
          </div>
          <button className="btn-icon" onClick={() => setIsVerifyModalOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '16px', marginBottom: '1.25rem' }}>
          <img src={brecho.avatar} alt={brecho.name} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
          <div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{brecho.name}</h3>
            <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><MapPin size={14} />{brecho.location}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Star size={14} color="var(--brand-amber)" fill="var(--brand-amber)" />{brecho.rating}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><ShoppingBag size={14} />{brecho.salesCount} vendas</span>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem', fontSize: '0.88rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '0.85rem', borderRadius: '12px' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>CNPJ/CPF do Responsável:</span>
            <div style={{ fontFamily: 'monospace', fontWeight: 700, marginTop: '0.2rem' }}>14.892.304/0001-92 (Isadora Eggers)</div>
          </div>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '0.85rem', borderRadius: '12px' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Tempo de Plataforma:</span>
            <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>8 meses ativamente vendendo</div>
          </div>

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '0.85rem', borderRadius: '12px' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Índice de Satisfação dos Clientes:</span>
            <div style={{ fontWeight: 700, color: 'var(--brand-emerald)', marginTop: '0.2rem' }}>98.4% de envios sem reclamação</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" style={{ flex: 1, color: 'var(--brand-rose)' }} onClick={handleReject}>
            <Ban size={18} />
            Recusar Selo
          </button>
          
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleApprove}>
            <Check size={18} />
            Conceder Selo Confiável
          </button>
        </div>
      </div>
    </div>
  );
};
