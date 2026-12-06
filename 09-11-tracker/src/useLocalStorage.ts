import { useState, useEffect } from 'react';
import { z } from 'zod';

export function useLocalStorage<T>(key: string, schema: z.ZodType<T>, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const result = schema.safeParse(JSON.parse(localStorage.getItem(key) || 'null'));
      return result.success ? result.data : fallback;
    } catch { return fallback; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Можно продолжать в памяти. */ }
  }, [key, value]);
  return [value, setValue] as const;
}
