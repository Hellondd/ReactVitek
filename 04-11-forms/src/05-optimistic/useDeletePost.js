import { useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from '../api';

export function useDeletePost(page, onSuccess) {
  const cache = useQueryClient();
  const key = ['posts', { page }];
  return useMutation({
    mutationFn: id => request('posts/' + id, 'DELETE'),
    onMutate: async id => {
      await cache.cancelQueries({ queryKey: key });
      const previous = cache.getQueryData(key);
      cache.setQueryData(key, data => ({ items: data.items.filter(p => p.id !== id), total: data.total - 1 }));
      return { previous, key };
    },
    onError: (_error, _id, context) => {
      if (context) cache.setQueryData(context.key, context.previous);
    },
    onSuccess,
    onSettled: () => cache.invalidateQueries({ queryKey: ['posts'] }),
  });
}
