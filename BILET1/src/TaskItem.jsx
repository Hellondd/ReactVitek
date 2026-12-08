export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.done ? 'task done' : 'task'}>
      <span className="task-marker" aria-hidden="true">{task.done ? '✓' : ''}</span>
      <span className="task-text">{task.text}</span>
      <div className="actions">
        <button className="toggle" type="button" aria-pressed={task.done} onClick={() => onToggle(task.id)}>Выполнено</button>
        <button className="delete" type="button" onClick={() => onDelete(task.id)}>Удалить</button>
      </div>
    </li>
  );
}
