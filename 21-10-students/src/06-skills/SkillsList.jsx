import Badge from '../02-badge/Badge';

export default function SkillsList({ skills }) {
  return <div className="row">{skills.map(skill => <Badge key={skill} text={skill} color="#dceae2" />)}</div>;
}
