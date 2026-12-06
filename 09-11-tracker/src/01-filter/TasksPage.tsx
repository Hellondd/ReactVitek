import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../Store';
import { useFavorites } from '../02-clear/FavoritesContext';
import EmptyState from '../03-empty/EmptyState';
import TaskCard from '../04-search/TaskCard';
import { useDebounce } from '../04-search/useDebounce';
import TaskForm from '../TaskForm';

const filters = { all: 'Все', active: 'Активные', done: 'Выполненные', favorites: 'Избранные' };
export default function TasksPage() {
  const { tasks, toggleDone, remove, loading, failed } = useStore();
  const { favorites, toggle } = useFavorites();
  const [params, setParams] = useSearchParams();
  const filter = params.get('filter') || 'all';
  const [search, setSearch] = useState('');
  const query = useDebounce(search).trim().toLowerCase();
  const visible = useMemo(() => tasks.filter(t => t.title.toLowerCase().includes(query)
    && (filter !== 'active' || !t.done) && (filter !== 'done' || t.done)
    && (filter !== 'favorites' || favorites.includes(t.id))), [tasks, filter, favorites, query]);
  const empty = filter === 'favorites' && !favorites.length ? 'Ты пока ничего не добавил в избранное ⭐' :
    !tasks.length ? 'Задач пока нет. Создай первую!' : 'По этим условиям задач нет';
  return <><h1>Задачи</h1><TaskForm /><label>Поиск по названию<input value={search} onChange={e => setSearch(e.target.value)} /></label>
    <nav>{Object.entries(filters).map(([id, label]) => <button key={id} aria-pressed={id === filter}
      onClick={() => setParams(id === 'all' ? {} : { filter: id })}>{label}</button>)}</nav>
    {visible.map(task => <TaskCard key={task.id} task={task} favorite={favorites.includes(task.id)}
      toggle={toggle} toggleDone={toggleDone} remove={remove} />)}
    {!visible.length && !loading && !failed && <EmptyState title={empty} />}</>;
}
