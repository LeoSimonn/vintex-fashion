import React from 'react';
import { useApp } from '../../context/AppContext';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';

export const CartView: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, setActiveView } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const estimatedShipping = cart.length > 0 ? 12.90 : 0;
  const total = subtotal + estimatedShipping;

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>Seu Carrinho de Compras</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          {cart.length > 0 ? `${cart.length} item(s) selecionado(s) para compra` : 'Seu carrinho ainda está vazio.'}
        </p>
      </div>

      {cart.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2.5rem', alignItems: 'start' }}>
          
          {/* Item List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cart.map(item => (
              <div 
                key={item.product.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem'
                }}
              >
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.name} 
                  style={{ width: '84px', height: '100px', objectFit: 'cover', borderRadius: '12px' }} 
                />

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--brand-emerald)', fontWeight: 700, marginBottom: '0.2rem' }}>
                    {item.product.brechoName}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>{item.product.name}</h3>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    Tamanho {item.product.size} • Condição: {item.product.condition}
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    R$ {item.product.price.toFixed(2)}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-secondary)', padding: '0.25rem 0.5rem', borderRadius: '8px' }}>
                  <button 
                    onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                    style={{ fontWeight: 700, padding: '0 0.5rem', fontSize: '1rem' }}
                  >
                    -
                  </button>
                  <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                  <button 
                    onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                    style={{ fontWeight: 700, padding: '0 0.5rem', fontSize: '1rem' }}
                  >
                    +
                  </button>
                </div>

                <button 
                  className="btn-icon" 
                  onClick={() => removeFromCart(item.product.id)}
                  style={{ color: 'var(--brand-rose)' }}
                  title="Remover produto"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* Summary Sidebar */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-md)' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              Resumo do Pedido
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem', fontSize: '0.92rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Subtotal ({cart.length} itens)</span>
                <span>R$ {subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Frete Simulado</span>
                <span>R$ {estimatedShipping.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-primary)', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
                <span>Total</span>
                <span style={{ color: 'var(--brand-emerald)' }}>R$ {total.toFixed(2)}</span>
              </div>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '0.9rem', fontSize: '1.05rem', marginBottom: '1rem' }}
              onClick={() => setActiveView('checkout')}
            >
              Continuar compra
              <ArrowRight size={18} />
            </button>

            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.4rem', background: 'var(--bg-secondary)', padding: '0.85rem', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={14} color="var(--brand-emerald)" />
                <span>Compra Segura Garantida pela Vintex</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Truck size={14} color="var(--brand-emerald)" />
                <span>Envio rastreado direto do brechó</span>
              </div>
            </div>
          </div>

        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: '24px', border: '1px solid var(--border-color)' }}>
          <ShoppingBag size={56} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Seu carrinho está vazio</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
            Navegue pelas peças exclusivas e adicione achadinhos ao seu carrinho.
          </p>
          <button className="btn btn-primary" onClick={() => setActiveView('explore')}>
            Explorar Produtos
          </button>
        </div>
      )}
    </div>
  );
};
