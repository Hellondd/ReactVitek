import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { request } from '../api';

const schema = z.object({
  name: z.string().trim().min(2, 'Минимум 2 символа'),
  email: z.string().email('Проверь email'),
  age: z.coerce.number().int().min(18, 'Возраст от 18 лет'),
  role: z.enum(['viewer', 'editor', 'admin']),
  password: z.string().min(8, 'Минимум 8 символов'),
  confirmPassword: z.string(), bio: z.string().max(500, 'Максимум 500 символов'),
}).refine(data => data.password === data.confirmPassword, { path: ['confirmPassword'], message: 'Пароли не совпадают' });
const fields = [
  ['name', 'Имя', 'text'], ['email', 'Почта пользователя', 'email'], ['age', 'Возраст', 'number'],
  ['password', 'Новый пароль', 'password'], ['confirmPassword', 'Повтор пароля', 'password'],
];
export default function UserForm() {
  const [message, setMessage] = useState('');
  const { register, reset, setError, handleSubmit, formState: { isSubmitting, isDirty, isValid, errors } } = useForm({
    resolver: zodResolver(schema), mode: 'onChange', defaultValues: { role: 'viewer', bio: '' },
  });
  async function submit({ name, email, age, role, bio }) {
    setMessage('');
    try {
      await request('register', 'POST', { name, email, age, role, bio });
      setMessage('Создан профиль: ' + name); reset();
    } catch (e) { setError(e.status === 409 ? 'email' : 'root', { message: e.message }); }
  }
  return <form noValidate onSubmit={handleSubmit(submit)}><h2>Новый пользователь</h2>
    {fields.map(([name, label, type]) => <label key={name}>{label}<input type={type} {...register(name)} />
      {errors[name] && <small role="alert">{errors[name].message}</small>}</label>)}
    <label>Роль<select {...register('role')}><option>viewer</option><option>editor</option><option>admin</option></select></label>
    <label>О себе<textarea {...register('bio')} /></label><small>{errors.bio?.message}</small>
    <button disabled={!isDirty || !isValid || isSubmitting}>Создать профиль</button>
    {message && <p role="status">{message}</p>}{errors.root && <p role="alert">{errors.root.message}</p>}</form>;
}
