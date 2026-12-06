import { useQuery } from '@tanstack/react-query';
import { request } from '../api';

export default function PostDetail({ id }) {
  const detail = useQuery({ queryKey: ['posts', id], queryFn: () => request('posts/' + id) });
  if (detail.isPending) return <p>Загрузка записи…</p>;
  if (detail.isError) return <p role="alert">{detail.error.message}</p>;
  return <article><h3>{detail.data.title}</h3><p>{detail.data.body}</p></article>;
}
