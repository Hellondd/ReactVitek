import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FavoritesProvider } from './02-clear/FavoritesContext';
import { Store } from './Store';
import App from './App';
import '../../shared/styles.css';

const client = new QueryClient();
createRoot(document.getElementById('root')!).render(
  <BrowserRouter><QueryClientProvider client={client}><FavoritesProvider><Store><App /></Store></FavoritesProvider></QueryClientProvider></BrowserRouter>
);
