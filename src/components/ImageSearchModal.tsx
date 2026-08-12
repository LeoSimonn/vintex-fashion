import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Upload, Sparkles, Check } from 'lucide-react';
import { ProductCard } from './ProductCard';

export const ImageSearchModal: React.FC = () => {
  const { isImageSearchOpen, setIsImageSearchOpen, products } = useApp();
  const [scanning, setScanning] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);
  const [selectedSample, setSelectedSample] = useState<string | null>(null);

  if (!isImageSearchOpen) return null;

  const samples = [
    {
      id: 's1',
      title: 'Jaqueta Jeans Oversized',
      url: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 's2',
      title: 'Vestido Y2K Floral',
      url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 's3',
      title: 'Calça Cargo Utilitária',
      url: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=400'
    }
  ];

  const handleScanSample = (sampleUrl: string) => {
    setSelectedSample(sampleUrl);
    setScanning(true);
    setHasScanned(false);

    setTimeout(() => {
      setScanning(false);
      setHasScanned(true);
    }, 1500);
  };

  const handleReset = () => {
    setScanning(false);
    setHasScanned(false);
    setSelectedSample(null);
  };

  const matchedProducts = products.slice(0, 4);

  return (
    <div className="modal-backdrop" onClick={() => setIsImageSearchOpen(false)}>
      <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '680px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ background: 'var(--brand-emerald-light)', padding: '0.4rem', borderRadius: '10px', color: 'var(--brand-emerald)' }}>
              <Sparkles size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem' }}>Busca por Imagem com Vintex IA</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Envie uma foto de um look ou peça para encontrar opções parecidas
              </p>
            </div>
          </div>
          <button className="btn-icon" onClick={() => setIsImageSearchOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {!hasScanned && !scanning && (
          <div>
            <div 
              style={{
                border: '2px dashed var(--border-color)',
                borderRadius: '16px',
                padding: '2.5rem 1.5rem',
                textAlign: 'center',
                background: 'var(--bg-secondary)',
                marginBottom: '1.5rem',
                cursor: 'pointer'
              }}
              onClick={() => handleScanSample(samples[0].url)}
            >
              <Upload size={36} style={{ color: 'var(--brand-emerald)', marginBottom: '0.75rem' }} />
              <h4 style={{ marginBottom: '0.25rem' }}>Arraste uma foto ou clique para enviar</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Formatos aceitos: JPG, PNG ou WEBP
              </p>
            </div>

            <div>
              <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                Ou teste com uma foto de demonstração:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                {samples.map(sample => (
                  <div
                    key={sample.id}
                    onClick={() => handleScanSample(sample.url)}
                    style={{
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '1px solid var(--border-color)',
                      cursor: 'pointer',
                      background: 'var(--bg-card)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <img src={sample.url} alt={sample.title} style={{ width: '100%', height: '110px', objectFit: 'cover' }} />
                    <div style={{ padding: '0.5rem', fontSize: '0.78rem', fontWeight: 600, textAlign: 'center' }}>
                      {sample.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {scanning && (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <div style={{ position: 'relative', width: '140px', height: '140px', margin: '0 auto 1.5rem auto', borderRadius: '16px', overflow: 'hidden' }}>
              <img src={selectedSample || samples[0].url} alt="scanning" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '4px',
                  background: 'var(--brand-emerald)',
                  boxShadow: '0 0 15px var(--brand-emerald)',
                  animation: 'scanAnim 1.5s infinite linear'
                }} 
              />
            </div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Analisando padrão e textura da peça...</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>A Vintex IA está varrendo o catálogo de brechós.</p>
          </div>
        )}

        {hasScanned && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', background: 'var(--brand-emerald-light)', padding: '0.75rem 1rem', borderRadius: '12px', color: 'var(--brand-emerald)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>
                <Check size={18} />
                <span>Encontramos peças com estilo e corte muito parecidos!</span>
              </div>
              <button className="btn-sm btn-secondary" onClick={handleReset}>
                Outra foto
              </button>
            </div>

            <div className="product-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', maxHeight: '420px', overflowY: 'auto', paddingRight: '0.25rem' }}>
              {matchedProducts.map(p => (
                <div key={p.id} onClick={() => setIsImageSearchOpen(false)}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
