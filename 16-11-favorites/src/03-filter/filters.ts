export const filters = [
  { id: 'all', label: 'Все' }, { id: 'active', label: 'Активные' }, { id: 'done', label: 'Выполненные' },
] as const;
export type Filter = typeof filters[number]['id'];
