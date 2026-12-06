import { createContext, useCallback, useContext, type ReactNode } from 'react';
import { z } from 'zod';
import { useLocalStorage } from '../useLocalStorage';

interface FavoritesContextValue {
  favorites: string[];
  toggle: (id: string) => void;
  removeFavorite: (id: string) => void;
  clearFavorites: () => void;
}
const Context = createContext<FavoritesContextValue | null>(null);
export function useFavorites() {
  const value = useContext(Context);
  if (!value) throw new Error('Требуется FavoritesProvider');
  return value;
}
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, set] = useLocalStorage('tracker.favorites', z.array(z.string()), []);
  const toggle = useCallback((id: string) => set(ids => ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]), [set]);
  const removeFavorite = useCallback((id: string) => set(ids => ids.filter(i => i !== id)), [set]);
  return <Context.Provider value={{ favorites, toggle, clearFavorites: () => set([]), removeFavorite }}>{children}</Context.Provider>;
}
