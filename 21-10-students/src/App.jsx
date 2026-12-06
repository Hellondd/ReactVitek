import { useState } from 'react';
import { students } from './students';
import Footer from './01-footer/Footer';
import StatCard from './04-stats/StatCard';
import StudentList from './07-sort/StudentList';

export default function App() {
  const [sortBy, setSortBy] = useState('name');
  const average = students.reduce((sum, student) => sum + student.gpa, 0) / students.length;
  return <main><header><h1>Каталог студентов</h1></header>
    <div className="grid">
      <StatCard label="Всего студентов" icon="🎓" value={students.length} color="#dfeee6" />
      <StatCard label="Средний балл" icon="⭐" value={average.toFixed(2)} color="#ffefcb" />
      <StatCard label="Младший возраст" icon="📅" value={Math.min(...students.map(s => s.age))} color="#e2ecfc" />
      <StatCard label="Городов" icon="📍" value={new Set(students.map(s => s.city)).size} color="#f4e3ed" />
    </div>
    <h2 style={{ marginTop: '2rem' }}>Список студентов</h2>
    <label>Сортировка<select value={sortBy} onChange={e => setSortBy(e.target.value)}>
      <option value="name">По имени</option><option value="gpa">По среднему баллу</option>
    </select></label><StudentList students={students} sortBy={sortBy} /><hr /><Footer />
  </main>;
}
