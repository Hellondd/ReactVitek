export default function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return <section><h2>{title}</h2>{hint && <p>{hint}</p>}</section>;
}
