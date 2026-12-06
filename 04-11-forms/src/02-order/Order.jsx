import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const item = z.object({ name: z.string().trim().min(1, 'Введите товар'), quantity: z.coerce.number().int().min(1, 'Минимум одна штука') });
const schema = z.object({ items: z.array(item).min(1) });
const blank = { name: '', quantity: 1 };

export default function Order() {
  const [receipt, setReceipt] = useState('');
  const { control, register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { items: [blank] }, resolver: zodResolver(schema),
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'items' });
  return <form onSubmit={handleSubmit(({ items }) => setReceipt(items.map(i => i.name + ' × ' + i.quantity).join(', ')))}>
    <h2>Заказ</h2>{fields.map((field, i) => <div key={field.id} className="row">
      <label>Товар<input {...register('items.' + i + '.name')} /><small>{errors.items?.[i]?.name?.message}</small></label>
      <label>Количество<input type="number" {...register('items.' + i + '.quantity')} /><small>{errors.items?.[i]?.quantity?.message}</small></label>
      <button type="button" disabled={fields.length === 1} onClick={() => remove(i)}>Убрать</button></div>)}
    <div className="row"><button type="button" onClick={() => append({ ...blank })}>Добавить товар</button><button>Оформить</button></div>
    {receipt && <p role="status">Заказ принят: {receipt}</p>}</form>;
}
