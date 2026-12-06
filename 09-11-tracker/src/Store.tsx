import { createContext, useCallback, useContext, useEffect, type ReactNode } from 'react';
import { z } from 'zod';
import { useQuery } from '@tanstack/react-query';
import { fetchTasks, taskSchema, type Task, type Fields } from './model';
import { useLocalStorage } from './useLocalStorage';
import { useFavorites } from './02-clear/FavoritesContext';

function useStoreState() {
  const [saved, setSaved] = useLocalStorage<Task[] | null>('tracker.tasks', z.array(taskSchema).nullable(), null);
  const [theme, setTheme] = useLocalStorage('tracker.theme', z.enum(['light', 'dark']), 'light');
  const { removeFavorite, clearFavorites } = useFavorites();
  const seed = useQuery({ queryKey: ['tasks'], queryFn: fetchTasks, enabled: saved === null, retry: false });
  useEffect(() => {
    if (seed.data) setSaved(previous => previous ?? seed.data);
  }, [seed.data, setSaved]);
  const save = (fields: Fields, id?: string) => {
    const newId = id || crypto.randomUUID();
    setSaved(list => id ? (list || []).map(t => t.id === id ? { ...t, ...fields } : t)
      : [{ ...fields, id: newId, done: false }, ...(list || [])]);
  };
  const toggleDone = useCallback((id: string) => setSaved(list => (list || []).map(t => t.id === id ? { ...t, done: !t.done } : t)), [setSaved]);
  const remove = useCallback((id: string) => {
    setSaved(list => (list || []).filter(t => t.id !== id)); removeFavorite(id);
  }, [removeFavorite, setSaved]);
  function reset() { setSaved([]); setTheme('light'); clearFavorites(); }
  return { tasks: saved ?? seed.data ?? [], save, toggleDone, remove, reset, theme,
    switchTheme: () => setTheme(t => t === 'light' ? 'dark' : 'light'),
    loading: saved === null && seed.isPending, failed: saved === null && seed.isError, retry: seed.refetch };
}
const Context = createContext<ReturnType<typeof useStoreState> | null>(null);
export function Store({ children }: { children: ReactNode }) {
  const state = useStoreState();
  return <Context.Provider value={state}><div data-theme={state.theme}>{children}</div></Context.Provider>;
}
export function useStore() {
  const value = useContext(Context);
  if (!value) throw new Error('Требуется Store');
  return value;
}
