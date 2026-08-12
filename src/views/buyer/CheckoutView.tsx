import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import confetti from 'canvas-confetti';
import { CheckCircle2, Truck, CreditCard, MapPin } from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const { cart, placeOrder, setActiveView } = useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [name, setName] = useState('Isadora Eggers');
  const [street, setStreet] = useState('Rua dos Andradas, 450 - Ap 302');
  const [city, setCity] = useState('Porto Alegre, RS');
  const [zip, setZip] = useState('90010-001');

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'pickup'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'credit' | 'pix'>('pix');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCost = shippingMethod === 'standard' ? 12.90 : 0.00;
  const total = subtotal + shippingCost;

  const handleFinishCheckout = () => {
    // Fire confetti celebration!
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    placeOrder(shippingMethod, { name, street, city, zip });
    setActiveView('order-success');
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem', maxWidth: '900px' }}>
      
      {/* Step Indicator Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', background: 'var(--border-color)', zIndex: 1, transform: 'translateY(-50%)' }} />
        
        {[
          { num: 1, label: '1. Entrega' },
          { num: 2, label: '2. Envio' },
          { num: 3, label: '3. Pagamento' },
          { num: 4, label: '4. Confirmação' }
        ].map(st => (
          <div key={st.num} style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', background: 'var(--bg-main)', padding: '0 0.5rem' }}>
            <div 
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: step >= st.num ? 'var(--brand-emerald)' : 'var(--bg-secondary)',
                color: step >= st.num ? '#ffffff' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.9rem',
                border: step === st.num ? '3px solid var(--brand-emerald-light)' : 'none'
              }}
            >
              {st.num}
            </div>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: step >= st.num ? 'var(--text-primary)' : 'var(--text-muted)' }}>
              {st.label}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem' }}>
        
        {/* Main Step Form Card */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.75rem' }}>
          
          {/* STEP 1: ENTREGA */}
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={22} color="var(--brand-emerald)" />
                Endereço de Entrega
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                    Nome Completo
                  </label>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={e => setName(e.target.value)}
                    style={{ width: '100%', padding: '0.7rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                    Endereço Completo com Número / Complemento
                  </label>
                  <input 
                    type="text" 
                    value={street} 
                    onChange={e => setStreet(e.target.value)}
                    style={{ width: '100%', padding: '0.7rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                      Cidade / Estado
                    </label>
                    <input 
                      type="text" 
                      value={city} 
                      onChange={e => setCity(e.target.value)}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)', color: 'var(--text-primary)' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                      CEP
                    </label>
                    <input 
                      type="text" 
                      value={zip} 
                      onChange={e => setZip(e.target.value)}
                      style={{ width: '100%', padding: '0.7rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)', color: 'var(--text-primary)' }}
                    />
                  </div>
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setStep(2)}>
                Avançar para Envio
              </button>
            </div>
          )}

          {/* STEP 2: MÉTODO DE ENTREGA */}
          {step === 2 && (
            <div>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Truck size={22} color="var(--brand-emerald)" />
                Método de Entrega
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
                <div 
                  onClick={() => setShippingMethod('standard')}
                  style={{
                    border: shippingMethod === 'standard' ? '2px solid var(--brand-emerald)' : '1px solid var(--border-color)',
                    background: shippingMethod === 'standard' ? 'var(--brand-emerald-light)' : 'var(--bg-main)',
                    borderRadius: '14px',
                    padding: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Entrega Padrão Correios / Transportadora</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Chega em 3 a 5 dias úteis</div>
                  </div>
                  <div style={{ fontWeight: 800, color: 'var(--brand-emerald)' }}>R$ 12,90</div>
                </div>

                <div 
                  onClick={() => setShippingMethod('pickup')}
                  style={{
                    border: shippingMethod === 'pickup' ? '2px solid var(--brand-emerald)' : '1px solid var(--border-color)',
                    background: shippingMethod === 'pickup' ? 'var(--brand-emerald-light)' : 'var(--bg-main)',
                    borderRadius: '14px',
                    padding: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Retirada Direta no Brechó</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Combine o horário diretamente com o vendedor</div>
                  </div>
                  <div style={{ fontWeight: 800, color: 'var(--brand-emerald)' }}>Grátis</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-secondary" onClick={() => setStep(1)}>Voltar</button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep(3)}>Avançar para Pagamento</button>
              </div>
            </div>
          )}

          {/* STEP 3: PAGAMENTO */}
          {step === 3 && (
            <div>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CreditCard size={22} color="var(--brand-emerald)" />
                Forma de Pagamento (Simulado)
              </h2>

              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <button 
                  className={`btn ${paymentMethod === 'pix' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ flex: 1 }}
                  onClick={() => setPaymentMethod('pix')}
                >
                  ⚡ Pix Instântaneo
                </button>
                <button 
                  className={`btn ${paymentMethod === 'credit' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ flex: 1 }}
                  onClick={() => setPaymentMethod('credit')}
                >
                  💳 Cartão de Crédito
                </button>
              </div>

              {paymentMethod === 'pix' ? (
                <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '14px', textAlign: 'center', marginBottom: '1.5rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>QR Code de Teste de Pix</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>O pedido será confirmado automaticamente após clicar em Finalizar.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
                  <input type="text" placeholder="Número do Cartão Fictício (0000 0000 0000 0000)" style={{ width: '100%', padding: '0.7rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)' }} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <input type="text" placeholder="Validade (12/28)" style={{ padding: '0.7rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)' }} />
                    <input type="text" placeholder="CVV (123)" style={{ padding: '0.7rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)' }} />
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-secondary" onClick={() => setStep(2)}>Voltar</button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep(4)}>Revisar Pedido</button>
              </div>
            </div>
          )}

          {/* STEP 4: CONFIRMAÇÃO */}
          {step === 4 && (
            <div>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={22} color="var(--brand-emerald)" />
                Confirmar e Finalizar Compra
              </h2>

              <div style={{ background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '14px', marginBottom: '1.5rem', fontSize: '0.88rem' }}>
                <div style={{ marginBottom: '0.75rem' }}>
                  <strong>Destinatário:</strong> {name}
                </div>
                <div style={{ marginBottom: '0.75rem' }}>
                  <strong>Endereço:</strong> {street}, {city} - CEP {zip}
                </div>
                <div>
                  <strong>Frete:</strong> {shippingMethod === 'standard' ? 'Entrega Padrão (R$ 12,90)' : 'Retirada no Brechó (Grátis)'}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-secondary" onClick={() => setStep(3)}>Voltar</button>
                <button 
                  className="btn btn-primary pulse-anim" 
                  style={{ flex: 1, padding: '0.85rem', fontSize: '1.05rem' }} 
                  onClick={handleFinishCheckout}
                >
                  Finalizar compra
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Order Summary Column */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.5rem', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
            Itens ({cart.length})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem', maxHeight: '240px', overflowY: 'auto' }}>
            {cart.map(item => (
              <div key={item.product.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <img src={item.product.images[0]} alt="" style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.product.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Tam {item.product.size} • Qtd {item.quantity}
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                  R$ {(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Subtotal</span>
              <span>R$ {subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Frete</span>
              <span>R$ {shippingCost.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.25rem', color: 'var(--brand-emerald)', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
              <span>Total</span>
              <span>R$ {total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
