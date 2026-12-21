import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Search, Heart, UserRound, ArrowUpRight, SlidersHorizontal, X, Sparkles, ChevronDown, Check, Compass } from 'lucide-react';
import { z } from 'zod';
import { products, categories, brands } from '@/data/products';
import { filterProducts, formatPrice } from '@/utils/products';
import { useFavorites } from '@/hooks/use-favorites';
import { ProductCard } from '@/components/fashion/product-card';
import { FilterSelect } from '@/components/fashion/filter-select';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import type { Product, ProductFilters } from '@/types/product';

export const Route = createFileRoute('/')({
 validateSearch: z.object({ q:z.string().optional(), category:z.string().optional(), gender:z.string().optional(), brand:z.string().optional(), max:z.coerce.number().optional(), sort:z.string().optional(), saved:z.boolean().optional() }),
 head: () => ({ meta: [{title:'Acha Vibe — Encontre seu próximo look'},{name:'description',content:'Descubra moda com a sua vibe. Explore looks, encontre peças e salve suas inspirações favoritas.'},{property:'og:title',content:'Acha Vibe — Moda com a sua personalidade'},{property:'og:description',content:'Uma nova maneira de descobrir peças, looks e marcas que combinam com você.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] }),
 component: FashionDiscovery,
});
function FashionDiscovery() {
 const filters = Route.useSearch();
 const navigate = Route.useNavigate();
 const {favorites,toggle,ready} = useFavorites();
 const [selected,setSelected] = useState<Product | null>(null);
 const [filterOpen,setFilterOpen] = useState(false);
 const [accountOpen,setAccountOpen] = useState(false);
 const [categoryOpen,setCategoryOpen] = useState(false);
 const visible = filterProducts(products,filters,favorites);
 const activeCategory = filters.category ?? 'Para você';
 const filterCount = [filters.gender,filters.brand,filters.max].filter(Boolean).length;
 function update(patch: ProductFilters) { void navigate({to:'.',search:previous=>({...previous,...patch}),replace:true}); }
 function reset() { void navigate({to:'.',search:{},replace:true}); }
 return <div className="fashion-app">
  <header className="site-header"><div className="header-inner">
   <button className="wordmark" onClick={reset} aria-label="Acha Vibe, início">acha<span>vibe</span><span className="logo-dot">.</span></button>
   <button className="explore-button" onClick={()=>setCategoryOpen(!categoryOpen)} aria-expanded={categoryOpen}><Compass size={17}/> Explorar <ChevronDown size={13}/></button>
   <div className="search-box"><Search size={19}/><input aria-label="Pesquisar produtos" placeholder="Encontre peças, marcas e a sua próxima vibe" value={filters.q ?? ''} onChange={e=>update({q:e.target.value})}/>{filters.q ? <button aria-label="Limpar pesquisa" onClick={()=>update({q:''})}><X size={16}/></button> : <kbd>/</kbd>}</div>
   <div className="header-actions"><button className={`header-icon ${filters.saved ? 'active' : ''}`} aria-label="Meus favoritos" onClick={()=>update({saved:!filters.saved})}><Heart size={21}/>{favorites.length>0 && <span className="favorite-count">{favorites.length}</span>}</button><span className="header-divider"/><button className="header-icon profile-icon" aria-label="Meu perfil" onClick={()=>setAccountOpen(true)}><UserRound size={20}/></button><button className="account-button" onClick={()=>setAccountOpen(true)}>Entrar <ArrowUpRight size={15}/></button></div>
  </div>{categoryOpen && <div className="explore-menu">{categories.map(category=><button key={category} onClick={()=>{update({category});setCategoryOpen(false);}}>{category}</button>)}</div>}</header>
  <main className="main-content">
   <div className="intro-row"><div><div className="eyebrow"><span/> INSPIRAÇÃO QUE VESTE VOCÊ</div><h1>{filters.saved ? 'Sua coleção de boas escolhas.' : <>Seu estilo. Sua próxima <span>vibe.</span></>}</h1><p>Descubra peças que combinam com você. Salve o que inspira.</p></div><div className="curation-note"><Sparkles size={16}/><span>Boas peças. Novas possibilidades.</span></div></div>
   <nav className="category-nav" aria-label="Categorias">{categories.map(category=><button key={category} className={activeCategory===category ? 'selected' : ''} aria-pressed={activeCategory===category} onClick={()=>update({category})}>{category==='Para você' && <Sparkles size={14}/>} {category}</button>)}</nav>
   <section className="catalog-toolbar" aria-label="Controles da vitrine"><div className="results-label"><span>{filters.saved ? 'Seus favoritos' : activeCategory==='Para você' ? 'Uma seleção para você' : activeCategory}</span><span className="result-count" aria-live="polite">{visible.length} peças</span></div><div className="toolbar-actions"><button className={`filter-button ${filterOpen ? 'active' : ''}`} onClick={()=>setFilterOpen(!filterOpen)} aria-expanded={filterOpen}><SlidersHorizontal size={15}/>Filtros{filterCount>0 && <span>{filterCount}</span>}</button><div className="sort-control"><span>Ordenar:</span><FilterSelect label="Ordenar produtos" value={filters.sort ?? 'popular'} onChange={sort=>update({sort})} options={[{value:'popular',label:'Mais populares'},{value:'price-asc',label:'Menor preço'},{value:'price-desc',label:'Maior preço'}]}/></div></div></section>
   {filterOpen && <section className="filter-panel" aria-label="Filtros de produtos"><FilterSelect label="Gênero" value={filters.gender || 'all'} onChange={gender=>update({gender:gender==='all'?'':gender})} options={[{value:'all',label:'Todos os gêneros'},{value:'Masculino',label:'Masculino'},{value:'Feminino',label:'Feminino'}]}/><FilterSelect label="Marca" value={filters.brand || 'all'} onChange={brand=>update({brand:brand==='all'?'':brand})} options={[{value:'all',label:'Todas as marcas'},...brands.map(brand=>({value:brand,label:brand}))]}/><FilterSelect label="Faixa de preço" value={String(filters.max || 'all')} onChange={max=>update({max:max==='all'?0:Number(max)})} options={[{value:'all',label:'Qualquer preço'},{value:'300',label:'Até R$ 300'},{value:'500',label:'Até R$ 500'},{value:'800',label:'Até R$ 800'}]}/><button className="clear-filters" onClick={()=>update({gender:'',brand:'',max:0})}>Limpar filtros <X size={13}/></button></section>}
   {visible.length>0 ? <div className="masonry-grid">{visible.map((product)=><ProductCard key={product.id} product={product} saved={favorites.includes(product.id)} onSave={()=>toggle(product.id)} onOpen={()=>setSelected(product)}/>)}</div> : <div className="empty-state"><Heart size={34}/><h2>{filters.saved ? 'Sua inspiração começa aqui' : 'Ainda não encontramos essa vibe'}</h2><p>{filters.saved ? 'Toque no coração das peças que você adora para guardar aqui.' : 'Experimente outra pesquisa ou ajuste os filtros.'}</p><button className="primary-button" onClick={reset}>Explorar peças</button></div>}
   <footer className="catalog-footer"><span className="footer-brand">acha<span>vibe.</span></span><p>Inspiração sem fim. Estilo do seu jeito.</p><span>Vitrine demonstrativa · Preços ilustrativos</span>{ready && <span className="sr-only" data-testid="client-ready">Vitrine pronta</span>}</footer>
  </main>
  <Dialog open={selected!==null} onOpenChange={open=>{if(!open)setSelected(null);}}><DialogContent className="product-dialog">{selected && <><div className="detail-image"><span className="photo-placeholder" aria-hidden="true">{selected.brand}</span></div><div className="detail-info"><div className="eyebrow">ENCONTRE SUA VIBE</div><span className="detail-brand">{selected.brand}</span><DialogTitle>{selected.name}</DialogTitle><div className="detail-price">{formatPrice(selected.price)}{selected.originalPrice && <del>{formatPrice(selected.originalPrice)}</del>}</div><DialogDescription>{selected.description}</DialogDescription><div className="detail-tags"><span>{selected.gender}</span><span>{selected.category}</span><span>{selected.style}</span></div><a className="primary-button store-button" href={selected.storeUrl} target="_blank" rel="noopener noreferrer">Visitar {selected.brand} <ArrowUpRight size={18}/></a><button className="detail-save" onClick={()=>toggle(selected.id)}><Heart size={18} fill={favorites.includes(selected.id)?'currentColor':'none'}/>{favorites.includes(selected.id)?'Salvo nos favoritos':'Salvar nos favoritos'}</button><p className="store-disclaimer"><Check size={13}/>Você será direcionado ao site da marca, não à página desta peça.</p></div></>}</DialogContent></Dialog>
  <Dialog open={accountOpen} onOpenChange={setAccountOpen}><DialogContent className="account-dialog"><UserRound size={32}/><DialogTitle>Uma vibe só sua</DialogTitle><DialogDescription>O acesso à conta estará disponível em uma próxima versão. Por enquanto, explore todas as peças e salve seus favoritos neste navegador, sem precisar entrar.</DialogDescription><button className="primary-button" onClick={()=>setAccountOpen(false)}>Continuar explorando <ArrowUpRight size={16}/></button></DialogContent></Dialog>
 </div>;
}
