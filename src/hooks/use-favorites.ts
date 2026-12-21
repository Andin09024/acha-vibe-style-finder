import { useEffect, useState } from 'react';
import { toggleFavorite } from '@/utils/products';
export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const data: unknown = JSON.parse(localStorage.getItem('acha-vibe-favorites') ?? '[]'); if (Array.isArray(data)) setFavorites(data.filter((x): x is number => typeof x === 'number')); } catch { /* Corrupt or unavailable storage does not prevent browsing. */ }
    setReady(true);
  }, []);
  function toggle(id: number) { setFavorites(previous => { const next = toggleFavorite(previous, id); try { localStorage.setItem('acha-vibe-favorites', JSON.stringify(next)); } catch { /* Favorites remain available for this session. */ } return next; }); }
  return { favorites, toggle, ready };
}
