import type { Product, ProductFilters } from '@/types/product';
export const formatPrice = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
export const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function filterProducts(products: Product[], filters: ProductFilters, favorites: number[] = []) {
  const q = normalize(filters.q ?? '').trim();
  const result = products.filter(p => {
    const category = filters.category;
    return (!q || normalize(`${p.name} ${p.brand} ${p.category} ${p.gender} ${p.style}`).includes(q))
      && (!category || category === 'Para você' || [p.category, p.gender, p.style].includes(category))
      && (!filters.gender || p.gender === filters.gender)
      && (!filters.brand || p.brand === filters.brand)
      && (!filters.max || p.price <= filters.max)
      && (!filters.saved || favorites.includes(p.id));
  });
  return result.sort((a,b) => filters.sort === 'price-asc' ? a.price-b.price : filters.sort === 'price-desc' ? b.price-a.price : b.popularity-a.popularity);
}
export function toggleFavorite(favorites: number[], id: number) { return favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id]; }
