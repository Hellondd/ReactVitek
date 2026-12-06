import StudentCard from '../03-honors/StudentCard';

export default function StudentList({ students, sortBy }) {
  const sorted = [...students].sort((a, b) => sortBy === 'gpa'
    ? b.gpa - a.gpa : a.name.localeCompare(b.name, 'ru'));
  return <div className="grid">{sorted.map(s => <StudentCard key={s.id} student={s} />)}</div>;
}
