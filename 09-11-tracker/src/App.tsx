import { Link, Outlet, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useStore } from './Store';
import { useFavorites } from './02-clear/FavoritesContext';
import { projects } from './model';
import TasksPage from './01-filter/TasksPage';
import TaskForm from './TaskForm';

function Layout() {
  const { favorites, clearFavorites } = useFavorites();
  const { loading, failed, retry } = useStore();
  return <main><nav><Link to="/">Обзор</Link><Link to="/tasks">Задачи</Link><Link to="/settings">Настройки</Link>
    <Link to="/tasks?filter=favorites">⭐ {favorites.length}</Link>
    {favorites.length > 0 && <button onClick={clearFavorites}>Очистить избранное</button>}</nav><hr />
    {loading && <p role="status">Загрузка задач…</p>}
    {failed && <p role="alert">Не удалось загрузить начальный список. Можно создать свою задачу. <button onClick={() => retry()}>Повторить</button></p>}
    <Outlet /></main>;
}
function Dashboard() {
  const { tasks } = useStore();
  const done = tasks.filter(t => t.done).length;
  return <><h1>Обзор задач</h1><p>Всего: {tasks.length} · Выполнено: {done} · Активно: {tasks.length - done}</p>
    <div className="grid">{projects.map(p => <article key={p}><h2>{p}</h2>{tasks.filter(t => t.project === p).length}</article>)}</div>
    <p><Link to="/tasks">Перейти к задачам</Link></p></>;
}
function Detail() {
  const { id } = useParams();
  const { tasks, remove, loading, failed } = useStore();
  const task = tasks.find(t => t.id === id);
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  if (!task && (loading || failed)) return null;
  if (!task) return <><h1>Задача не найдена</h1><Link to="/tasks">К списку</Link></>;
  return <><h1>{task.title}</h1><p>{task.done ? 'Выполнена' : 'Активна'} · {task.project} · Приоритет: {task.priority} · Срок: {task.due || 'без срока'}</p>
    <div className="row"><button onClick={() => history.state?.idx > 0 ? navigate(-1) : navigate('/tasks')}>Назад</button>
    <button onClick={() => setParams({ edit: '1' })}>Редактировать</button>
    <button onClick={() => { remove(task.id); navigate('/tasks'); }}>Удалить</button></div>
    {params.has('edit') && <TaskForm task={task} finish={() => setParams({})} />}</>;
}
function Settings() {
  const { theme, switchTheme, reset } = useStore();
  return <><h1>Настройки</h1><p>Тема: {theme === 'light' ? 'светлая' : 'тёмная'}</p>
    <div className="row"><button onClick={switchTheme}>Сменить тему</button>
    <button onClick={() => { if (confirm('Очистить задачи, избранное и настройки?')) reset(); }}>Сбросить данные</button></div></>;
}
export default function App() {
  return <Routes><Route element={<Layout />}><Route index element={<Dashboard />} /><Route path="tasks" element={<TasksPage />} />
    <Route path="tasks/:id" element={<Detail />} /><Route path="settings" element={<Settings />} /></Route>
    <Route path="*" element={<main><h1>404 · Страница не найдена</h1><Link to="/">На главную</Link></main>} /></Routes>;
}
