import Avatar from '../05-avatar/Avatar';
import SkillsList from '../06-skills/SkillsList';
import Badge from '../02-badge/Badge';

export default function StudentCard({ student }) {
  const { name, age, course, city, gpa, skills } = student;
  return <article>
    <div className="row"><Avatar name={name} /><h3>{name}</h3></div>
    <p>{city} · {age} лет · {course} курс</p>
    <p>Средний балл {gpa.toFixed(1)} {gpa >= 4.5 && <Badge text="🏆 Отличник" color="#ffecb3" />}</p>
    <SkillsList skills={skills} />
  </article>;
}
