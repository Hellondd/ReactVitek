export default function Avatar({ name }) {
  return <img width="48" height="48" style={{ borderRadius: '50%' }} alt={name}
    src={'https://ui-avatars.com/api/?name=' + encodeURIComponent(name)} />;
}
