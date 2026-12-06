import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { request } from '../api';

export default function Register() {
  const [success, setSuccess] = useState('');
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm();
  async function submit({ email }) {
    setSuccess('');
    try { await request('register', 'POST', { email }); setSuccess('Адрес зарегистрирован'); }
    catch (err) { setError(err.status === 409 ? 'email' : 'root', { message: err.message }); }
  }
  return <form onSubmit={handleSubmit(submit)}><h2>Регистрация адреса</h2>
    <label>Email<input type="email" required {...register('email')} /></label>
    <p>Для проверки занятого адреса введи student@example.com.</p>
    {(errors.email || errors.root) && <p role="alert">{(errors.email || errors.root).message}</p>}
    <button disabled={isSubmitting}>Зарегистрировать</button>{success && <p role="status">{success}</p>}</form>;
}
