import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/ProductCard';
import type { ChatMessage } from '../../types';
import { Sparkles, Send, Camera, Shirt, DollarSign } from 'lucide-react';

export const VintexAiHubView: React.FC = () => {
  const { products, setActiveView, setIsImageSearchOpen, setIsAiPriceSuggestOpen } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'vintex',
      text: 'Olá, Isadora! Sou a Vintex, sua assistente de inteligência artificial de moda circular. Como posso te ajudar a renovar o estilo hoje?',
      time: 'Agora mesmo'
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    { label: 'Recomende algo para mim', icon: Sparkles },
    { label: 'Montar um look à noite', icon: Shirt },
    { label: 'Buscar usando uma foto', icon: Camera },
    { label: 'Quanto vale minha peça?', icon: DollarSign }
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    // Add User Message
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: query,
      time: 'Agora mesmo'
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    // Simulate AI Response
    setTimeout(() => {
      let replyText = 'Separei algumas peças maravilhosas em brechós parceiros que combinam perfeitamente com o seu pedido!';
      let recommended = products.slice(0, 3);

      if (query.toLowerCase().includes('foto') || query.toLowerCase().includes('imagem')) {
        replyText = 'Abri nossa ferramenta de escaneamento por imagem! Você pode escolher uma foto do seu dispositivo ou testar com nossas amostras.';
        setIsImageSearchOpen(true);
      } else if (query.toLowerCase().includes('preço') || query.toLowerCase().includes('quanto vale')) {
        replyText = 'Abri o calculador inteligente de precificação para vendedores! Basta informar a marca e estado da peça.';
        setIsAiPriceSuggestOpen(true);
      } else if (query.toLowerCase().includes('look') || query.toLowerCase().includes('noite')) {
        replyText = 'Selecionei uma jaqueta oversized jeans com calça cargo e bolsa baguette para um visual urbano moderno. Clique no botão abaixo para ver a combinação completa!';
      }

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'vintex',
        text: replyText,
        recommendedProducts: recommended,
        time: 'Agora mesmo'
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="container" style={{ padding: '2rem 1.25rem 4rem 1.25rem', maxWidth: '880px' }}>
      
      {/* Hero Title */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'var(--brand-violet-light)', color: 'var(--brand-violet)', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.75rem' }}>
          <Sparkles size={16} />
          <span>Assistente Virtual Vintex IA</span>
        </div>

        <h1 style={{ fontSize: '2.4rem', marginBottom: '0.4rem' }}>O que você procura hoje?</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '540px', margin: '0 auto' }}>
          Posso encontrar peças, recomendar estilos ou montar um look completo para você.
        </p>
      </div>

      {/* Quick Prompts Bar */}
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {quickPrompts.map((qp, i) => {
          const Icon = qp.icon;
          return (
            <button
              key={i}
              className="btn btn-secondary btn-sm"
              onClick={() => {
                if (qp.label === 'Montar um look à noite') {
                  setActiveView('look-builder');
                } else if (qp.label === 'Buscar usando uma foto') {
                  setIsImageSearchOpen(true);
                } else if (qp.label === 'Quanto vale minha peça?') {
                  setIsAiPriceSuggestOpen(true);
                } else {
                  handleSend(qp.label);
                }
              }}
              style={{ borderRadius: '999px', padding: '0.55rem 1.1rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            >
              <Icon size={16} color="var(--brand-violet)" />
              {qp.label}
            </button>
          );
        })}
      </div>

      {/* Chat Container Card */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '1.5rem', boxShadow: 'var(--shadow-md)', minHeight: '420px', display: 'flex', flexDirection: 'column' }}>
        
        {/* Messages Scroll Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem', overflowY: 'auto', marginBottom: '1.5rem', paddingRight: '0.5rem' }}>
          {messages.map(msg => (
            <div 
              key={msg.id}
              style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: msg.sender === 'user' ? '80%' : '90%',
                display: 'flex',
                gap: '0.75rem'
              }}
            >
              {msg.sender === 'vintex' && (
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--brand-violet), #6d28d9)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Sparkles size={20} />
                </div>
              )}

              <div>
                <div 
                  style={{
                    background: msg.sender === 'user' ? 'linear-gradient(135deg, var(--brand-emerald), #047857)' : 'var(--bg-secondary)',
                    color: msg.sender === 'user' ? '#ffffff' : 'var(--text-primary)',
                    padding: '1rem 1.25rem',
                    borderRadius: msg.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                    fontSize: '0.95rem',
                    lineHeight: 1.5,
                    border: msg.sender === 'user' ? 'none' : '1px solid var(--border-subtle)'
                  }}
                >
                  {msg.text}
                </div>

                {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                  <div style={{ marginTop: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                      GARIMPOS RECOMENDADOS PELA IA:
                    </div>
                    <div className="product-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.85rem' }}>
                      {msg.recommendedProducts.map(p => (
                        <ProductCard key={p.id} product={p} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'var(--brand-violet)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={20} />
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '0.75rem 1.25rem', borderRadius: '20px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Vintex IA está analisando estilos...
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div style={{ display: 'flex', gap: '0.75rem', position: 'relative' }}>
          <input 
            type="text" 
            placeholder="Digite o que você está procurando (ex: Jaqueta de couro anos 90 por até R$ 120)..."
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            style={{
              flex: 1,
              padding: '0.9rem 1.25rem',
              borderRadius: '14px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-main)',
              color: 'var(--text-primary)'
            }}
          />

          <button 
            className="btn btn-violet"
            onClick={() => handleSend()}
            style={{ padding: '0.9rem 1.5rem' }}
          >
            <Send size={18} />
          </button>
        </div>

      </div>
    </div>
  );
};
