import { useState } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

export default function TaskPage({ getInitialTasks, onChange }) {
  const [tasks, setTasks] = useState(getInitialTasks);
  const completed = tasks.filter((task) => task.done).length;

  function updateTasks(nextTasks) {
    setTasks(nextTasks);
    onChange(nextTasks);
  }

  function addTask(text) {
    const task = { id: crypto.randomUUID(), text, done: false };
    updateTasks([...tasks, task]);
  }

  function toggleTask(id) {
    updateTasks(tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  function deleteTask(id) {
    updateTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <>
      <header className="page-heading">
        <div>
          <h1>Мои задачи</h1>
          <p className="counter" role="status">Всего: <strong>{tasks.length}</strong>, выполнено: <strong>{completed}</strong></p>
        </div>
        <div className="paper-stack" aria-hidden="true">
          <div className="paper"><i>✓</i><i>✓</i><i /></div>
        </div>
      </header>
      <TaskForm onAdd={addTask} />
      <section aria-labelledby="list-title">
        <h2 id="list-title">Список задач</h2>
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      </section>
    </>
  );
}
