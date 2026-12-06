import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';
import { ThemeProvider, ThemeSwitch } from './01-theme/Theme';
import { AuthProvider, Protected, Account } from './02-auth/Auth';
import { CartProvider, Cart } from './03-cart/Cart';
import Todo from './practice-todo/Todo';
import Catalog from './06-memo/Catalog';

export default function App() {
  return <BrowserRouter><ThemeProvider><AuthProvider><CartProvider><main>
    <h1>Музыкальный магазин</h1>
    <nav><Link to="/">Каталог</Link><Link to="/cart">Корзина</Link><Link to="/login">Аккаунт</Link><Link to="/todo">Учебный Todo</Link><ThemeSwitch /></nav>
    <Routes><Route path="/todo" element={<Todo />} /><Route path="/" element={<Catalog />} /><Route path="/login" element={<Account />} />
      <Route path="/cart" element={<Protected><Cart /></Protected>} /></Routes>
  </main></CartProvider></AuthProvider></ThemeProvider></BrowserRouter>;
}
