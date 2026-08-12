import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, ShoppingBag, RefreshCw } from 'lucide-react';

export const LookBuilderView: React.FC = () => {
  const { products, addToCart, setActiveView } = useApp();

  // Pick top, bottom, shoes, accessory
  const tops = products.filter(p => p.category === 'Jaquetas' || p.category === 'Camisetas');
  const bottoms = products.filter(p => p.category === 'Calças' || p.category === 'Saias');
  const shoes = products.filter(p => p.category === 'Calçados');
  const accessories = products.filter(p => p.category === 'Acessórios');

  const [topIdx, setTopIdx] = useState(0);
  const [bottomIdx, setBottomIdx] = useState(0);
  const [shoeIdx, setShoeIdx] = useState(0);
  const [accIdx, setAccIdx] = useState(0);

  const selectedTop = tops[topIdx % tops.length] || products[0];
  const selectedBottom = bottoms[bottomIdx % bottoms.length] || products[1];
  const selectedShoe = shoes[shoeIdx % shoes.length] || products[2];
  const selectedAcc = accessories[accIdx % accessories.length] || products[7];

  const totalPrice = selectedTop.price + selectedBottom.price + selectedShoe.price + selectedAcc.price;

  const handleRandomizeLook = () => {
    setTopIdx(prev => prev + 1);
    setBottomIdx(prev => prev + 1);
    setShoeIdx(prev => prev + 1);
    setAccIdx(prev => prev + 1);
  };

  const handleAddEntireLookToCart = () => {
    addToCart(selectedTop);
    addToCart(selectedBottom);
    addToCart(selectedShoe);
    addToCart(selectedAcc);
    setActiveView('cart');
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'var(--brand-violet-light)', color: 'var(--brand-violet)', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.75rem' }}>
          <Sparkles size={16} />
          <span>Montador de Look Inteligente</span>
        </div>

        <h1 style={{ fontSize: '2.4rem', marginBottom: '0.4rem' }}>Combine Garimpos & Monte seu Outfit</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '560px', margin: '0 auto' }}>
          A Vintex IA combina 4 peças autênticas de brechós locais para criar um visual coeso.
        </p>
      </div>

      {/* 4 Outfit Slots */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        
        {/* SLOT 1: PARTE DE CIMA */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-violet)', marginBottom: '0.75rem' }}>
            1. PARTE DE CIMA
          </div>
          <img src={selectedTop.images[0]} alt={selectedTop.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '14px', marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>{selectedTop.name}</h4>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{selectedTop.brechoName}</div>
          <div style={{ fontWeight: 800, color: 'var(--brand-emerald)', fontSize: '1.1rem', marginBottom: '0.75rem' }}>
            R$ {selectedTop.price.toFixed(2)}
          </div>
          <button className="btn-sm btn-secondary" onClick={() => setTopIdx(prev => prev + 1)} style={{ width: '100%' }}>
            Trocar Peça
          </button>
        </div>

        {/* SLOT 2: PARTE DE BAIXO */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-violet)', marginBottom: '0.75rem' }}>
            2. PARTE DE BAIXO
          </div>
          <img src={selectedBottom.images[0]} alt={selectedBottom.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '14px', marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>{selectedBottom.name}</h4>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{selectedBottom.brechoName}</div>
          <div style={{ fontWeight: 800, color: 'var(--brand-emerald)', fontSize: '1.1rem', marginBottom: '0.75rem' }}>
            R$ {selectedBottom.price.toFixed(2)}
          </div>
          <button className="btn-sm btn-secondary" onClick={() => setBottomIdx(prev => prev + 1)} style={{ width: '100%' }}>
            Trocar Peça
          </button>
        </div>

        {/* SLOT 3: CALÇADO */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-violet)', marginBottom: '0.75rem' }}>
            3. CALÇADO
          </div>
          <img src={selectedShoe.images[0]} alt={selectedShoe.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '14px', marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>{selectedShoe.name}</h4>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{selectedShoe.brechoName}</div>
          <div style={{ fontWeight: 800, color: 'var(--brand-emerald)', fontSize: '1.1rem', marginBottom: '0.75rem' }}>
            R$ {selectedShoe.price.toFixed(2)}
          </div>
          <button className="btn-sm btn-secondary" onClick={() => setShoeIdx(prev => prev + 1)} style={{ width: '100%' }}>
            Trocar Peça
          </button>
        </div>

        {/* SLOT 4: ACESSÓRIO */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-violet)', marginBottom: '0.75rem' }}>
            4. ACESSÓRIO
          </div>
          <img src={selectedAcc.images[0]} alt={selectedAcc.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '14px', marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>{selectedAcc.name}</h4>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{selectedAcc.brechoName}</div>
          <div style={{ fontWeight: 800, color: 'var(--brand-emerald)', fontSize: '1.1rem', marginBottom: '0.75rem' }}>
            R$ {selectedAcc.price.toFixed(2)}
          </div>
          <button className="btn-sm btn-secondary" onClick={() => setAccIdx(prev => prev + 1)} style={{ width: '100%' }}>
            Trocar Peça
          </button>
        </div>

      </div>

      {/* Summary Box */}
      <div style={{ background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-secondary) 100%)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', boxShadow: 'var(--shadow-md)' }}>
        <div>
          <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)' }}>VALOR TOTAL DO OUTFIT COMPLETO:</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--brand-emerald)' }}>
            R$ {totalPrice.toFixed(2)}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={handleRandomizeLook}>
            <RefreshCw size={18} />
            Gerar outro look com IA
          </button>

          <button className="btn btn-primary" onClick={handleAddEntireLookToCart}>
            <ShoppingBag size={18} />
            Adicionar look ao carrinho
          </button>
        </div>
      </div>

    </div>
  );
};
