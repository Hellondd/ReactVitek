import { memo } from 'react';
import { Link } from 'react-router-dom';
import { type Task } from '../model';

interface Props {
  task: Task; favorite: boolean;
  toggleDone: (id: string) => void; toggle: (id: string) => void; remove: (id: string) => void;
}
export default memo(function TaskCard({ task, favorite, toggleDone, toggle, remove }: Props) {
  if (import.meta.env.DEV) console.log('Рендер задачи', task.id);
  return <article><h3><Link to={'/tasks/' + task.id}>{task.title}</Link></h3>
    <p>{task.project} · {task.priority} приоритет{task.due && ' · ' + task.due}</p>
    <div className="row"><label className="row"><input type="checkbox" checked={task.done} onChange={() => toggleDone(task.id)} /> Выполнена</label>
    <button aria-pressed={favorite} onClick={() => toggle(task.id)}>{favorite ? '★ В избранном' : '☆ В избранное'}</button>
    <Link to={'/tasks/' + task.id + '?edit=1'}>Редактировать</Link><button onClick={() => remove(task.id)}>Удалить</button></div></article>;
});
