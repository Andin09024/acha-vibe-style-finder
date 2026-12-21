import { describe, expect, it } from 'vitest';
import { products } from '@/data/products';
import { filterProducts, toggleFavorite } from './products';
import type { Product } from '@/types/product';

const fixture: Product[] = [
  { id: 1, name: 'Blazer de linho', brand: 'Marca A', price: 300, category: 'Blazers', gender: 'Feminino', style: 'Looks sociais', ratio: '2 / 3', popularity: 90, storeUrl: '', description: '', image: '', },
  { id: 2, name: 'Calça de alfaiataria', brand: 'Marca B', price: 200, category: 'Calças', gender: 'Masculino', style: 'Looks casuais', ratio: '2 / 3', popularity: 80, storeUrl: '', description: '', image: '' },
];

describe('Descoberta de moda', () => {
  it('inicia sem modelos cadastrados', () => {
    expect(products).toEqual([]);
  });

  it('filtra e ordena uma coleção fornecida', () => {
    expect(filterProducts(fixture, { q: 'linho' }).map(p => p.id)).toEqual([1]);
    expect(filterProducts(fixture, { gender: 'Masculino' }).map(p => p.id)).toEqual([2]);
    expect(filterProducts(fixture, { sort: 'price-asc' }).map(p => p.id)).toEqual([2, 1]);
  });

  it('adiciona e remove favoritos', () => {
    expect(toggleFavorite([], 1)).toEqual([1]);
    expect(toggleFavorite([1, 2], 1)).toEqual([2]);
  });
});
