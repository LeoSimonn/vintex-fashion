import React from 'react';
import type { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Check, MapPin } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { viewProduct, viewBrecho, isFavorite, toggleFavorite } = useApp();
  const fav = isFavorite(product.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const handleBrechoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    viewBrecho(product.brechoId);
  };

  return (
    <div 
      className="product-card"
      onClick={() => viewProduct(product.id)}
      style={{ cursor: 'pointer' }}
    >
      <div className="product-img-wrapper">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="product-img" 
          loading="lazy"
        />
        
        <button 
          className={`product-fav-btn ${fav ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          title={fav ? 'Remover dos favoritos' : 'Favoritar peça'}
        >
          <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
        </button>

        <div className="product-badge-condition">
          {product.condition}
        </div>
      </div>

      <div className="product-card-body">
        <div>
          <div className="product-meta">
            <span>Tamanho {product.size}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              <MapPin size={12} />
              {product.location.split(',')[0]}
            </span>
          </div>

          <h3 className="product-title">{product.name}</h3>
        </div>

        <div>
          <div className="product-price-row">
            <span className="product-price">R$ {product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="product-original-price">
                R$ {product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <div 
            className="product-brecho-row"
            onClick={handleBrechoClick}
            style={{ cursor: 'pointer' }}
          >
            <span style={{ fontWeight: 600 }}>{product.brechoName}</span>
            {product.isVerifiedBrecho && (
              <span className="verified-check" title="Brechó Confiável Verificado">
                <Check size={10} strokeWidth={3} />
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
