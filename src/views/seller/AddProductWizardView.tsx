import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AiPriceSuggestModal } from '../../components/AiPriceSuggestModal';
import { Sparkles, Upload, Check } from 'lucide-react';

export const AddProductWizardView: React.FC = () => {
  const { addProduct, setActiveView, setIsAiPriceSuggestOpen } = useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Product Form State
  const [name, setName] = useState('Jaqueta Puffer Oversized 90s');
  const [description, setDescription] = useState('Jaqueta puffer vintage em excelente estado de conservação, enchimento leve e caimento puffer autêntico.');
  const [category, setCategory] = useState('Jaquetas');
  const [brand] = useState('Vintage Nike');
  const [size, setSize] = useState('G');
  const [color] = useState('Preto');
  const [condition] = useState<'Novo' | 'Excelente' | 'Bom' | 'Usado'>('Excelente');
  const [price, setPrice] = useState<number>(84.90);
  const [selectedPhoto, setSelectedPhoto] = useState('https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800');

  const photoOptions = [
    'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800'
  ];

  const handlePublish = () => {
    addProduct({
      name,
      price,
      size,
      condition,
      category,
      color,
      brand,
      location: 'Porto Alegre, RS',
      brechoId: 'b1',
      brechoName: 'Brechó Aurora',
      isVerifiedBrecho: true,
      images: [selectedPhoto],
      description,
      status: 'active',
      styleTags: ['Vintage', 'Streetwear']
    });

    setActiveView('seller-products');
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem 1.25rem', maxWidth: '760px' }}>
      
      <AiPriceSuggestModal
        initialCategory={category}
        initialBrand={brand}
        onApplyPrice={newPrice => setPrice(newPrice)}
      />

      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>Cadastrar Novo Produto</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Anuncie uma peça no Brechó Aurora em 4 passos simples.</p>
      </div>

      {/* Step Progress */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
        {['1. Fotos', '2. Informações', '3. Precificação', '4. Revisão'].map((label, idx) => (
          <div 
            key={label}
            style={{
              flex: 1,
              padding: '0.65rem 0.5rem',
              textAlign: 'center',
              fontSize: '0.8rem',
              fontWeight: 700,
              borderRadius: '10px',
              background: step === idx + 1 ? 'var(--brand-emerald)' : step > idx + 1 ? 'var(--brand-emerald-light)' : 'var(--bg-card)',
              color: step === idx + 1 ? '#ffffff' : step > idx + 1 ? 'var(--brand-emerald)' : 'var(--text-muted)',
              border: '1px solid var(--border-color)'
            }}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Form Card */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '1.75rem' }}>
        
        {/* STEP 1: FOTOS */}
        {step === 1 && (
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>Passo 1: Fotos da Peça</h3>

            <div style={{ border: '2px dashed var(--border-color)', borderRadius: '16px', padding: '2rem 1rem', textAlign: 'center', background: 'var(--bg-main)', marginBottom: '1.5rem' }}>
              <Upload size={32} style={{ color: 'var(--brand-emerald)', marginBottom: '0.5rem' }} />
              <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Selecione ou envie as fotos do garimpo</p>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
                Fotos demonstrativas disponíveis:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                {photoOptions.map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt=""
                    onClick={() => setSelectedPhoto(url)}
                    style={{
                      width: '100%',
                      height: '110px',
                      objectFit: 'cover',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      border: selectedPhoto === url ? '3px solid var(--brand-emerald)' : '1px solid var(--border-color)',
                      opacity: selectedPhoto === url ? 1 : 0.6
                    }}
                  />
                ))}
              </div>
            </div>

            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setStep(2)}>
              Próximo: Informações
            </button>
          </div>
        )}

        {/* STEP 2: INFORMAÇÕES */}
        {step === 2 && (
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>Passo 2: Informações da Peça</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                  Título do Anúncio
                </label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                  Descrição
                </label>
                <textarea 
                  rows={3}
                  value={description} 
                  onChange={e => setDescription(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>Categoria</label>
                  <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)' }}>
                    <option value="Jaquetas">Jaquetas</option>
                    <option value="Calças">Calças</option>
                    <option value="Vestidos">Vestidos</option>
                    <option value="Camisetas">Camisetas</option>
                    <option value="Calçados">Calçados</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>Tamanho</label>
                  <select value={size} onChange={e => setSize(e.target.value)} style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)' }}>
                    <option value="PP">PP</option>
                    <option value="P">P</option>
                    <option value="M">M</option>
                    <option value="G">G</option>
                    <option value="GG">GG</option>
                  </select>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}>Voltar</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep(3)}>Próximo: Precificação</button>
            </div>
          </div>
        )}

        {/* STEP 3: PRECIFICAÇÃO */}
        {step === 3 && (
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>Passo 3: Definir Preço</h3>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                Preço de Venda (R$)
              </label>
              <input 
                type="number" 
                step="0.10"
                value={price} 
                onChange={e => setPrice(Number(e.target.value))}
                style={{ width: '100%', padding: '0.8rem', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--bg-main)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--brand-emerald)' }}
              />
            </div>

            {/* Vintex AI Suggestion CTA */}
            <div style={{ background: 'var(--brand-violet-light)', border: '1px solid var(--brand-violet)', padding: '1.25rem', borderRadius: '16px', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--brand-violet)' }}>Precisa de ajuda para precificar?</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>A Vintex IA analisa anúncios semelhantes e sugere a melhor faixa.</div>
              </div>
              <button className="btn-sm btn-violet" onClick={() => setIsAiPriceSuggestOpen(true)}>
                <Sparkles size={16} /> Sugerir preço
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-secondary" onClick={() => setStep(2)}>Voltar</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep(4)}>Próximo: Revisão</button>
            </div>
          </div>
        )}

        {/* STEP 4: REVISÃO & PUBLICAÇÃO */}
        {step === 4 && (
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>Passo 4: Revisar e Publicar Anúncio</h3>

            <div style={{ display: 'flex', gap: '1rem', background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '16px', marginBottom: '1.5rem' }}>
              <img src={selectedPhoto} alt="" style={{ width: '80px', height: '100px', borderRadius: '10px', objectFit: 'cover' }} />
              <div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>{name}</h4>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                  Categoria: {category} • Tamanho {size} • Estado: {condition}
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--brand-emerald)' }}>
                  R$ {price.toFixed(2)}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-secondary" onClick={() => setStep(3)}>Voltar</button>
              <button className="btn btn-primary pulse-anim" style={{ flex: 1 }} onClick={handlePublish}>
                <Check size={18} /> Publicar produto no catálogo
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
