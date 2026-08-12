import React from 'react';
import { useApp } from '../../context/AppContext';

export const SellerSalesView: React.FC = () => {
  const { orders } = useApp();

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Gestão de Vendas & Envio</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Acompanhe e gerencie os pedidos recebidos no Brechó Aurora.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {orders.map(order => (
          <div key={order.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-subtle)', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>Pedido {order.code}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: '0.75rem' }}>Comprador: {order.buyerName} ({order.date})</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ background: 'var(--brand-emerald-light)', color: 'var(--brand-emerald)', padding: '0.3rem 0.85rem', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 700 }}>
                  Status: {order.status}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
              {order.items.map(item => (
                <div key={item.product.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <img src={item.product.images[0]} alt="" style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.product.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Tamanho {item.product.size} • Qtd: {item.quantity}</div>
                  </div>
                  <div style={{ fontWeight: 800, color: 'var(--brand-emerald)' }}>
                    R$ {(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: 'var(--bg-secondary)', padding: '0.85rem 1rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <strong>Endereço de Envio:</strong> {order.address.street}, {order.address.city}
              </div>
              <button className="btn-sm btn-primary">
                Gerar Etiqueta de Envio
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
