import { z } from 'zod';

export const projects = ['Личное', 'Работа', 'Учёба'] as const;
export const priorities = ['Обычный', 'Высокий', 'Низкий'] as const;
export const formSchema = z.object({
  title: z.string().trim().min(3, 'Минимум 3 символа'),
  project: z.enum(projects), priority: z.enum(priorities), due: z.string(),
});
export const taskSchema = formSchema.extend({ id: z.string(), done: z.boolean() });
export type Task = z.infer<typeof taskSchema>;
export type Fields = z.infer<typeof formSchema>;
export const defaults: Fields = { title: '', project: 'Личное', priority: 'Обычный', due: '' };

export async function fetchTasks(): Promise<Task[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=20', { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const items = z.array(z.object({ id: z.number(), title: z.string(), completed: z.boolean() })).parse(await response.json());
  return items.map(t => ({ ...defaults, id: String(t.id), title: t.title, done: t.completed }));
}
