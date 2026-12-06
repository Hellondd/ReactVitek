export default function StatCard({ icon, label, value, color }) {
  return <article style={{ background: color }}><small>{label}</small><h2>{icon} {value}</h2></article>;
}
