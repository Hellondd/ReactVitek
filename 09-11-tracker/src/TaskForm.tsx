import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { defaults, formSchema, projects, priorities, type Task, type Fields } from './model';
import { useStore } from './Store';

export default function TaskForm({ task, finish }: { task?: Task; finish?: () => void }) {
  const { save } = useStore();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Fields>({
    resolver: zodResolver(formSchema), defaultValues: task || defaults,
  });
  return <form onSubmit={handleSubmit(values => { save(values, task?.id); reset(defaults); finish?.(); })}>
    <h2>{task ? 'Редактировать задачу' : 'Новая задача'}</h2>
    <label>Название<input {...register('title')} /></label>{errors.title && <p role="alert">{errors.title.message}</p>}
    <div className="row"><label>Проект<select {...register('project')}>{projects.map(s => <option key={s}>{s}</option>)}</select></label>
    <label>Приоритет<select {...register('priority')}>{priorities.map(s => <option key={s}>{s}</option>)}</select></label>
    <label>Срок<input type="date" {...register('due')} /></label></div>
    <div className="row"><button>{task ? 'Сохранить' : 'Добавить'}</button>{finish && <button type="button" onClick={finish}>Отмена</button>}</div>
  </form>;
}
