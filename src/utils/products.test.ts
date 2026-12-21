import { describe, expect, it } from 'vitest';
import { products } from '@/data/products';
import { filterProducts, toggleFavorite } from './products';
describe('Descoberta de moda',()=>{
 it('pesquisa por nome sem depender de acentos',()=>{expect(filterProducts(products,{q:'linho'}).map(p=>p.id)).toEqual([2,6,8,14,16]);expect(filterProducts(products,{q:'calça de'}).map(p=>p.id)).toEqual([13]);expect(filterProducts(products,{q:'calca de'}).map(p=>p.id)).toEqual([13]);});
 it('pesquisa por marca e categoria',()=>{expect(filterProducts(products,{q:'Mango'}).every(p=>p.brand==='Mango')).toBe(true);expect(filterProducts(products,{q:'Vestidos'}).length).toBe(2);});
 it('filtra categoria e gênero',()=>{const result=filterProducts(products,{category:'Blazers',gender:'Feminino'});expect(result.length).toBe(3);expect(result.every(p=>p.category==='Blazers' && p.gender==='Feminino')).toBe(true);});
 it('combina marca e limite de preço',()=>{const result=filterProducts(products,{brand:'Zara',max:300});expect(result.length).toBe(2);expect(result.every(p=>p.brand==='Zara' && p.price<=300)).toBe(true);});
 it('ordena pelo menor e maior preço e popularidade',()=>{for(const sort of ['price-asc','price-desc','popular']){const result=filterProducts(products,{sort});for(let i=1;i<result.length;i++){const prev=result[i-1]!;const next=result[i]!;expect(sort==='price-asc'?prev.price<=next.price:sort==='price-desc'?prev.price>=next.price:prev.popularity>=next.popularity).toBe(true);}}});
 it('adiciona e remove favoritos e mostra apenas os salvos',()=>{expect(toggleFavorite([],1)).toEqual([1]);expect(toggleFavorite([1,2],1)).toEqual([2]);expect(filterProducts(products,{saved:true},[2,5]).map(p=>p.id)).toEqual([2,5]);});
});
