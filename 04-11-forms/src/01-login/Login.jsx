import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  email: z.string().email('Введите действующий email'),
  password: z.string().min(8, 'Нужно не менее 8 символов'),
});
export default function Login() {
  const [submitted, setSubmitted] = useState('');
  const { register, handleSubmit, formState: { errors, isValid } } = useForm({ resolver: zodResolver(schema), mode: 'onChange' });
  return <form noValidate onSubmit={handleSubmit(({ email }) => setSubmitted(email))}><h2>Учебная форма входа</h2>
    <label>Email<input type="email" {...register('email')} /></label><small>{errors.email?.message}</small>
    <label>Пароль<input type="password" autoComplete="current-password" {...register('password')} /></label><small>{errors.password?.message}</small>
    <p><button disabled={!isValid}>Войти</button></p>{submitted && <p role="status">Форма принята для {submitted}</p>}</form>;
}
