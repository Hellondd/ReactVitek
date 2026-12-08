import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const text = value.trim();
    if (!text) {
      setError(true);
      return;
    }
    onAdd(text);
    setValue('');
    setError(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="task-text">Новая задача</label>
      <div className="form-row">
        <input id="task-text" value={value} placeholder="Что нужно сделать?"
          aria-invalid={error} aria-describedby={error ? 'task-error' : undefined}
          onChange={(event) => { setValue(event.target.value); setError(false); }} />
        <button className="add" type="submit"><span aria-hidden="true">＋</span>Добавить</button>
      </div>
      {error && <p className="error" id="task-error" role="alert">Введите текст задачи.</p>}
    </form>
  );
}
