import { createContext, useContext, useReducer } from 'react';

export const products = [
  { id: 1, title: 'Барабанные палочки', price: 850 },
  { id: 2, title: 'Кабель для гитары', price: 1200 },
  { id: 3, title: 'Медиатор', price: 75 },
];
const CartContext = createContext(null);
const Dispatch = createContext(null);
export const useCartDispatch = () => useContext(Dispatch);

function reducer(cart, { id, delta }) {
  const next = { ...cart };
  const quantity = (cart[id] || 0) + delta;
  if (quantity > 0) next[id] = quantity;
  else delete next[id];
  return next;
}
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, {});
  return <Dispatch.Provider value={dispatch}><CartContext.Provider value={cart}>{children}</CartContext.Provider></Dispatch.Provider>;
}
export function Cart() {
  const cart = useContext(CartContext);
  const dispatch = useCartDispatch();
  const items = products.filter(p => cart[p.id]);
  return <section><h2>Корзина</h2>{items.length === 0 && <p>Корзина пуста</p>}
    {items.map(p => <p className="row" key={p.id}>{p.title} · {p.price} ₽ × {cart[p.id]}
      <button aria-label={'Уменьшить ' + p.title} onClick={() => dispatch({ id: p.id, delta: -1 })}>−</button>
      <button aria-label={'Увеличить ' + p.title} onClick={() => dispatch({ id: p.id, delta: 1 })}>+</button>
    </p>)}<strong>Итого {items.reduce((sum, p) => sum + p.price * cart[p.id], 0)} ₽</strong></section>;
}
