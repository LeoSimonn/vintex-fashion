import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Sparkles, CheckCircle2, TrendingUp } from 'lucide-react';

interface AiPriceSuggestModalProps {
  initialCategory?: string;
  initialBrand?: string;
  onApplyPrice?: (price: number) => void;
}

export const AiPriceSuggestModal: React.FC<AiPriceSuggestModalProps> = ({
  initialCategory = 'Jaquetas',
  initialBrand = 'Levi\'s',
  onApplyPrice
}) => {
  const { isAiPriceSuggestOpen, setIsAiPriceSuggestOpen } = useApp();

  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState(initialBrand);
  const [condition, setCondition] = useState('Excelente');
  const [calculating, setCalculating] = useState(false);
  const [suggested, setSuggested] = useState(false);

  if (!isAiPriceSuggestOpen) return null;

  const handleCalculate = () => {
    setCalculating(true);
    setSuggested(false);
    setTimeout(() => {
      setCalculating(false);
      setSuggested(true);
    }, 1200);
  };

  const recommendedPrice = 84.90;
  const minRange = 75.00;
  const maxRange = 95.00;

  return (
    <div className="modal-backdrop" onClick={() => setIsAiPriceSuggestOpen(false)}>
      <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '500px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ background: 'var(--brand-violet-light)', padding: '0.4rem', borderRadius: '10px', color: 'var(--brand-violet)' }}>
              <Sparkles size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem' }}>Sugestão de Preço Inteligente</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Powered by Vintex IA Pricing Engine
              </p>
            </div>
          </div>
          <button className="btn-icon" onClick={() => setIsAiPriceSuggestOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {!suggested && !calculating && (
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '1.5rem' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                  Categoria da Peça
                </label>
                <select 
                  value={category} 
                  onChange={e => setCategory(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                >
                  <option value="Jaquetas">Jaquetas & Casacos</option>
                  <option value="Calças">Calças & Jeans</option>
                  <option value="Vestidos">Vestidos & Macacões</option>
                  <option value="Camisetas">Camisetas & Tops</option>
                  <option value="Calçados">Calçados & Tênis</option>
                  <option value="Acessórios">Acessórios</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                  Marca ou Estilo
                </label>
                <input 
                  type="text" 
                  value={brand} 
                  onChange={e => setBrand(e.target.value)}
                  placeholder="Ex: Levi's, Zara, Vintage Sem Marca..."
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                  Estado de Conservação
                </label>
                <select 
                  value={condition} 
                  onChange={e => setCondition(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-primary)' }}
                >
                  <option value="Novo">Novo com etiqueta</option>
                  <option value="Excelente">Excelente estado (sem marcas de uso)</option>
                  <option value="Bom">Bom estado (leves pátinas vintage)</option>
                  <option value="Usado">Usado com marcas</option>
                </select>
              </div>
            </div>

            <button className="btn btn-violet" style={{ width: '100%' }} onClick={handleCalculate}>
              <Sparkles size={18} />
              Calcular Preço Recomendado
            </button>
          </div>
        )}

        {calculating && (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
            <div className="pulse-anim" style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--brand-violet-light)', color: 'var(--brand-violet)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
              <TrendingUp size={30} />
            </div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Comparando vendas recentes de brechós...</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Analisando demanda para {brand} na categoria {category}.</p>
          </div>
        )}

        {suggested && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                FAIXA SUGERIDA DE ANÚNCIO
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                R$ {minRange.toFixed(2)} — R$ {maxRange.toFixed(2)}
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.85rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Preço recomendado para venda rápida:</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--brand-emerald)', lineHeight: 1.2, margin: '0.25rem 0' }}>
                  R$ {recommendedPrice.toFixed(2)}
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
              "Produtos da marca <strong>{brand}</strong> em estado <strong>{condition}</strong> costumam ter taxa de conversão 40% maior quando anunciados nesta faixa."
            </p>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button 
                className="btn btn-secondary" 
                style={{ flex: 1 }}
                onClick={() => setSuggested(false)}
              >
                Refazer
              </button>

              <button 
                className="btn btn-primary" 
                style={{ flex: 1 }}
                onClick={() => {
                  if (onApplyPrice) onApplyPrice(recommendedPrice);
                  setIsAiPriceSuggestOpen(false);
                }}
              >
                <CheckCircle2 size={18} />
                Usar Preço R$ {recommendedPrice.toFixed(2)}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
