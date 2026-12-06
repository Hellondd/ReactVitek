import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import UserForm from './practice-user/UserForm';
import Login from './01-login/Login';
import Order from './02-order/Order';
import Register from './03-server-error/Register';
import Posts from './06-pagination/Posts';

const client = new QueryClient({ defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } } });
export default function App() {
  return <QueryClientProvider client={client}><main><h1>Формы и посты</h1>
    <Login /><Order /><Register /><details><summary>Практика: профиль пользователя</summary><UserForm /></details><Posts /></main></QueryClientProvider>;
}
