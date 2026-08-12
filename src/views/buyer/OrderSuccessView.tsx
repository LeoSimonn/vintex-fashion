import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, ArrowRight, Package } from 'lucide-react';

export const OrderSuccessView: React.FC = () => {
  const { lastOrderCode, setActiveView } = useApp();

  const code = lastOrderCode || '#VTX-20384';

  return (
    <div className="container" style={{ padding: '4rem 1.25rem', maxWidth: '640px', textAlign: 'center' }}>
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '28px', padding: '3rem 2rem', boxShadow: 'var(--shadow-lg)' }}>
        
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
          <CheckCircle2 size={48} />
        </div>

        <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>Pedido realizado!</h1>
        
        <p style={{ fontSize: '1.1rem', color: 'var(--brand-emerald)', fontWeight: 700, marginBottom: '1.25rem' }}>
          Sua nova peça ganhou mais uma história.
        </p>

        <div style={{ display: 'inline-block', background: 'var(--bg-secondary)', padding: '0.6rem 1.5rem', borderRadius: '999px', fontFamily: 'monospace', fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '2rem' }}>
          Código: {code}
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.5 }}>
          Notificamos o brechó sobre a sua compra. Você receberá o código de rastreamento assim que o pacote for despachado.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-secondary" 
            onClick={() => setActiveView('user-profile')}
          >
            <Package size={18} />
            Acompanhar pedido
          </button>

          <button 
            className="btn btn-primary" 
            onClick={() => setActiveView('explore')}
          >
            Continuar explorando
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
};
