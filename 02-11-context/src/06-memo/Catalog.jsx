import { memo, useMemo, useState } from 'react';
import { products, useCartDispatch } from '../03-cart/Cart';
import { useDebounce } from '../04-debounce/useDebounce';
import { usePrevious } from '../05-previous/usePrevious';

const Product = memo(function Product({ product }) {
  const dispatch = useCartDispatch();
  if (import.meta.env.DEV) console.log('Рендер товара', product.id);
  return <article><h3>{product.title}</h3><p>{product.price} ₽</p>
    <button onClick={() => dispatch({ id: product.id, delta: 1 })}>В корзину</button></article>;
});
export default function Catalog() {
  const [query, setQuery] = useState('');
  const settled = useDebounce(query);
  const previous = usePrevious(settled);
  const items = useMemo(() => products.filter(p => p.title.toLowerCase().includes(settled.trim().toLowerCase())), [settled]);
  return <><label>Найти товар<input value={query} onChange={e => setQuery(e.target.value)} /></label>
    {query !== settled && <p role="status">Печатает...</p>}
    {previous && previous !== settled && <p>Предыдущий запрос: {previous}</p>}
    <div className="grid">{items.map(p => <Product key={p.id} product={p} />)}</div>
    {!items.length && <p>Товары не найдены</p>}</>;
}
