import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from '../api';
import PostDetail from '../04-post-detail/PostDetail';
import { useDeletePost } from '../05-optimistic/useDeletePost';

export default function Posts() {
  const [page, setPage] = useState(1);
  const [selected, select] = useState(null);
  const [title, setTitle] = useState('');
  const cache = useQueryClient();
  const list = useQuery({ queryKey: ['posts', { page }], queryFn: () => request('posts?page=' + page) });
  const remove = useDeletePost(page, (_result, id, context) => {
    if (selected === id) select(null);
    if (page > 1 && context?.previous?.items.length === 1) setPage(page - 1);
  });
  const add = useMutation({ mutationFn: () => request('posts', 'POST', { title, body: title }),
    onSuccess: () => { setTitle(''); setPage(1); return cache.invalidateQueries({ queryKey: ['posts'] }); } });
  function changePage(next) { setPage(next); select(null); }
  return <section><h2>Посты</h2><form onSubmit={e => { e.preventDefault(); add.mutate(); }}>
    <label>Заголовок поста<input value={title} onChange={e => setTitle(e.target.value)} /></label>
    <button disabled={!title.trim() || add.isPending || remove.isPending}>Создать пост</button></form>
    {(add.error || remove.error) && <p role="alert">{(add.error || remove.error).message}</p>}
    {list.isPending && <p>Загрузка постов…</p>}
    {list.isError && <p role="alert">{list.error.message} <button onClick={() => list.refetch()}>Повторить</button></p>}
    {list.data && <>{list.data.items.map(post => <p className="row" key={post.id}>
      <button onClick={() => select(post.id)}>{post.title}</button><button disabled={remove.isPending || add.isPending} onClick={() => remove.mutate(post.id)}>Удалить</button>
    </p>)}{!list.data.total && <p>Постов пока нет</p>}
    <nav><button disabled={page === 1 || remove.isPending} onClick={() => changePage(page - 1)}>Назад</button>
      Страница {page}<button disabled={page * 5 >= list.data.total || remove.isPending} onClick={() => changePage(page + 1)}>Вперёд</button></nav></>}
    {selected && <PostDetail id={selected} />}</section>;
}
