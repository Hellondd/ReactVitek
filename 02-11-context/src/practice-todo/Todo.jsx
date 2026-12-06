import { createContext, memo, useContext, useMemo, useReducer, useState } from 'react';

const Tasks = createContext([]);
const Dispatch = createContext(null);
function reducer(tasks, action) {
  switch (action.type) {
    case 'add': return [...tasks, { id: action.id, title: action.title, done: false }];
    case 'toggle': return tasks.map(t => t.id === action.id ? { ...t, done: !t.done } : t);
    case 'remove': return tasks.filter(t => t.id !== action.id);
    default: return tasks;
  }
}
const Task = memo(function Task({ task }) {
  const dispatch = useContext(Dispatch);
  if (import.meta.env.DEV) console.log('Рендер строки Todo', task.id);
  return <article className="row"><input type="checkbox" aria-label={task.title} checked={task.done}
    onChange={() => dispatch({ type: 'toggle', id: task.id })} />{task.title}
    <button onClick={() => dispatch({ type: 'remove', id: task.id })}>Удалить</button></article>;
});
function AddTask() {
  const dispatch = useContext(Dispatch);
  const [title, setTitle] = useState('');
  return <form onSubmit={e => {
    e.preventDefault();
    if (title.trim()) { dispatch({ type: 'add', id: crypto.randomUUID(), title: title.trim() }); setTitle(''); }
  }}><label>Новая задача<input value={title} onChange={e => setTitle(e.target.value)} /></label><button>Добавить</button></form>;
}
function List() {
  const tasks = useContext(Tasks);
  const [filter, setFilter] = useState('all');
  const visible = useMemo(() => tasks.filter(t => filter === 'all' || t.done === (filter === 'done')), [tasks, filter]);
  return <><label>Показать<select value={filter} onChange={e => setFilter(e.target.value)}>
    <option value="all">Все</option><option value="active">Активные</option><option value="done">Выполненные</option></select></label>
    {visible.map(task => <Task key={task.id} task={task} />)}{!visible.length && <p>Пусто</p>}</>;
}
export default function Todo() {
  const [tasks, dispatch] = useReducer(reducer, []);
  return <Tasks.Provider value={tasks}><Dispatch.Provider value={dispatch}><h2>Учебный Todo</h2><AddTask /><List /></Dispatch.Provider></Tasks.Provider>;
}
