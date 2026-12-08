import { useRef } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import TaskPage from './TaskPage';
import { INITIAL_TASKS } from './tasks';

export default function App() {
  // Снимок переживает смену страницы, пока открыто приложение.
  const snapshot = useRef(INITIAL_TASKS);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand"><span className="brand-mark" aria-hidden="true">✓</span>Планер</div>
          <nav aria-label="Основная навигация">
            <NavLink to="/" end>Задачи</NavLink>
            <NavLink to="/about">О приложении</NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={
            <TaskPage getInitialTasks={() => snapshot.current} onChange={(tasks) => { snapshot.current = tasks; }} />
          } />
          <Route path="/about" element={
            <article className="about">
              <h1>О приложении</h1>
              <p>«Мои задачи» — небольшой планер для повседневных дел. Запиши задачу, отметь её после выполнения или удали из списка.</p>
              <p>Можно заглянуть на эту страницу и вернуться к своему списку. После перезагрузки планер снова покажет три стартовые задачи.</p>
              <NavLink to="/">Вернуться к задачам →</NavLink>
            </article>
          } />
        </Routes>
      </main>
    </>
  );
}
