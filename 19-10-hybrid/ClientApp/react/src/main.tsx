import { useEffect, useState, type FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import '../../../../shared/styles.css';

function App() {
  const [user, setUser] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(true);
  useEffect(() => {
    fetch('/api/session').then(async res => {
      if (res.ok) setUser((await res.json()).name);
      else if (res.status !== 401) throw Error();
    }).catch(() => setMessage('API недоступен')).finally(() => setBusy(false));
  }, []);
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true); setMessage('');
    try {
      const res = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(res.status === 401 ? 'Проверь логин и пароль' : 'Проверь настройки API');
      setUser((await res.json()).name);
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Ошибка входа'); }
    finally { setBusy(false); }
  }
  async function logout() {
    setBusy(true);
    try {
      const res = await fetch('/api/logout', { method: 'POST' });
      if (!res.ok && res.status !== 401) throw Error();
      setUser(''); setMessage('');
    } catch { setMessage('Не удалось выйти'); }
    finally { setBusy(false); }
  }
  return <main><h1>Общий вход · React</h1>
    <a href={import.meta.env.DEV ? 'http://localhost:4200/angular/' : '/angular/'}>Открыть Angular</a>
    {user ? <section><p>Вы вошли как {user}</p><button disabled={busy} onClick={logout}>Выйти</button></section> :
      <form onSubmit={login}><label>Логин<input name="name" defaultValue="student" required /></label>
        <label>Пароль<input name="password" type="password" required /></label><button disabled={busy}>Войти</button></form>}
    {message && <p role="alert">{message}</p>}</main>;
}

createRoot(document.getElementById('root')!).render(<App />);
