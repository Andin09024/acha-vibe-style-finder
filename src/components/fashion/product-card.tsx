import { Heart, ArrowUpRight } from 'lucide-react';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/products';
interface Props { product: Product; saved: boolean; onSave: () => void; onOpen: () => void; priority: boolean; }
export function ProductCard({ product, saved, onSave, onOpen, priority }: Props) {
  return <article className="product-card" data-testid="product-card">
    <div className="product-image" style={{ aspectRatio: product.ratio }}>
      <button className="image-link" onClick={onOpen} aria-label={`Ver ${product.name}`}><img src={product.image} alt={product.name} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} /><span className="image-cta">Ver detalhes <ArrowUpRight size={15}/></span></button>
      {product.originalPrice && <span className="sale-badge">−{Math.round((1-product.price/product.originalPrice)*100)}%</span>}
      <button className={`save-button ${saved ? 'is-saved' : ''}`} aria-label={`${saved ? 'Remover' : 'Salvar'} ${product.name}`} aria-pressed={saved} onClick={onSave}><Heart size={17} fill={saved ? 'currentColor' : 'none'}/></button>
    </div>
    <button className="product-title" onClick={onOpen}>{product.name}</button>
    <div className="product-brand"><span className="brand-mark">{product.brand.charAt(0)}</span>{product.brand}</div>
    <div className="product-price">{formatPrice(product.price)} {product.originalPrice && <span>{formatPrice(product.originalPrice)}</span>}</div>
  </article>;
}
