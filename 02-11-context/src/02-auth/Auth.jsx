import { createContext, useContext, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

const Auth = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  return <Auth.Provider value={{ user, login: setUser, logout: () => setUser(null) }}>{children}</Auth.Provider>;
}
export function Protected({ children }) {
  const { user } = useContext(Auth);
  const location = useLocation();
  return user ? children : <Navigate replace to="/login" state={{ from: location.pathname }} />;
}
export function Account() {
  const { user, login, logout } = useContext(Auth);
  const navigate = useNavigate();
  const location = useLocation();
  function submit(e) {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get('name').trim();
    if (name) { login(name); navigate(location.state?.from || '/cart', { replace: true }); }
  }
  return user ? <p>{user} <button onClick={logout}>Выйти</button></p> :
    <form onSubmit={submit}><label>Имя<input name="name" required /></label><button>Войти</button></form>;
}
