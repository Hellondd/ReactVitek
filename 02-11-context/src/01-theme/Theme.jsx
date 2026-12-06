import { createContext, useContext, useEffect, useState } from 'react';

const Theme = createContext(null);
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('shop.theme') === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
  });
  useEffect(() => { try { localStorage.setItem('shop.theme', theme); } catch { /* Хранилище недоступно. */ } }, [theme]);
  return <Theme.Provider value={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
    <div data-theme={theme}>{children}</div>
  </Theme.Provider>;
}
export function ThemeSwitch() {
  const toggle = useContext(Theme);
  return <button onClick={toggle}>Сменить тему</button>;
}
