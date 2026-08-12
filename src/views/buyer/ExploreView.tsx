import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from '../../components/ProductCard';
import { Search, Sparkles, Filter, RotateCcw } from 'lucide-react';

export const ExploreView: React.FC = () => {
  const {
    products,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedSize,
    setSelectedSize,
    selectedCondition,
    setSelectedCondition,
    selectedStyle,
    setSelectedStyle,
    maxPrice,
    setMaxPrice,
    resetFilters,
    setIsImageSearchOpen
  } = useApp();

  const styleChips = [
    'Todos',
    'Feminino',
    'Masculino',
    'Vintage',
    'Streetwear',
    'Y2K',
    'Casual',
    'Social',
    'Esportivo'
  ];

  const categories = ['Todas', 'Jaquetas', 'Calças', 'Vestidos', 'Camisetas', 'Saias', 'Calçados', 'Acessórios'];
  const sizes = ['Todos', 'PP', 'P', 'M', 'G', 'GG', '37', '38', 'Único'];
  const conditions = ['Todas', 'Novo', 'Excelente', 'Bom', 'Usado'];

  const filteredProducts = products.filter(p => {
    // Search query match
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      const matchBrecho = p.brechoName.toLowerCase().includes(q);
      const matchCategory = p.category.toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchBrecho && !matchCategory) return false;
    }

    // Category filter
    if (selectedCategory !== 'Todas' && p.category !== selectedCategory) return false;

    // Size filter
    if (selectedSize !== 'Todos' && p.size !== selectedSize) return false;

    // Condition filter
    if (selectedCondition !== 'Todas' && p.condition !== selectedCondition) return false;

    // Style chip filter
    if (selectedStyle !== 'Todos' && !p.styleTags.includes(selectedStyle)) return false;

    // Price filter
    if (p.price > maxPrice) return false;

    return true;
  });

  return (
    <div className="container" style={{ padding: '2rem 1.25rem 4rem 1.25rem' }}>
      
      {/* Header & Search Bar */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>Catálogo & Descoberta</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
          Explore os garimpos selecionados dos melhores brechós do país
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '280px' }}>
            <Search 
              size={20} 
              style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} 
            />
            <input 
              type="text"
              placeholder="Busque uma peça, estilo, marca ou brechó..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem 0.85rem 3rem',
                borderRadius: '14px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                boxShadow: 'var(--shadow-sm)'
              }}
            />
          </div>

          <button 
            className="btn btn-violet"
            onClick={() => setIsImageSearchOpen(true)}
          >
            <Sparkles size={18} />
            Buscar por Imagem
          </button>
        </div>
      </div>

      {/* Style Chips */}
      <div style={{ display: 'flex', gap: '0.6rem', overflowX: 'auto', paddingBottom: '0.75rem', marginBottom: '2rem' }}>
        {styleChips.map(chip => (
          <button
            key={chip}
            className={`btn-sm ${selectedStyle === chip ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSelectedStyle(chip)}
            style={{ borderRadius: '999px', whiteSpace: 'nowrap', padding: '0.45rem 1.1rem' }}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Grid Layout (Filters Sidebar + Products) */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2rem' }}>
        
        {/* Filters Sidebar */}
        <aside style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.25rem', height: 'fit-content' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
              <Filter size={18} />
              <span>Filtros</span>
            </div>
            <button 
              onClick={resetFilters}
              style={{ fontSize: '0.8rem', color: 'var(--brand-rose)', display: 'flex', alignItems: 'center', gap: '0.2rem', fontWeight: 600 }}
            >
              <RotateCcw size={14} />
              Limpar
            </button>
          </div>

          {/* Category Filter */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              Categoria
            </label>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)', color: 'var(--text-primary)' }}
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Price Range Slider */}
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              <span>Preço Máximo</span>
              <span style={{ color: 'var(--brand-emerald)' }}>Até R$ {maxPrice}</span>
            </div>
            <input 
              type="range"
              min="30"
              max="300"
              step="10"
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--brand-emerald)' }}
            />
          </div>

          {/* Size Filter */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              Tamanho
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.4rem' }}>
              {sizes.map(sz => (
                <button
                  key={sz}
                  className={`btn-sm ${selectedSize === sz ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setSelectedSize(sz)}
                  style={{ borderRadius: '8px', fontSize: '0.78rem', padding: '0.35rem' }}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Condition Filter */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              Estado de Conservação
            </label>
            <select
              value={selectedCondition}
              onChange={e => setSelectedCondition(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)', color: 'var(--text-primary)' }}
            >
              {conditions.map(cd => (
                <option key={cd} value={cd}>{cd}</option>
              ))}
            </select>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Exibindo <strong>{filteredProducts.length}</strong> peças encontradas
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👕</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Nenhuma peça encontrada</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Tente alterar ou limpar os filtros de busca para encontrar outros achadinhos.
              </p>
              <button className="btn btn-secondary" onClick={resetFilters}>
                Limpar Todos os Filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
