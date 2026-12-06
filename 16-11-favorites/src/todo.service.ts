import { Injectable, InjectionToken, effect, inject, signal } from '@angular/core';
import { FavoritesService } from './favorites.service';

interface Todo { id: number; title: string; done: boolean; }
export const LIST_KEY = new InjectionToken<string>('Ключ списка', { providedIn: 'root', factory: () => 'personal' });
@Injectable({ providedIn: 'root' })
export class TodoService {
  private favorites = inject(FavoritesService);
  private key = 'angular.todos.' + inject(LIST_KEY);
  readonly todos = signal(this.load());
  private nextId = this.todos().reduce((max, t) => Math.max(max, t.id), 0) + 1;
  constructor() {
    effect(() => {
      const todos = this.todos();
      try { localStorage.setItem(this.key, JSON.stringify(todos)); } catch { /* Хранилище недоступно. */ }
    });
  }
  private load(): Todo[] {
    try {
      const saved = JSON.parse(localStorage.getItem(this.key) || 'null');
      if (Array.isArray(saved) && saved.every(t => t && Number.isSafeInteger(t.id) && typeof t.title === 'string' && typeof t.done === 'boolean')) return saved;
    } catch { /* Восстанавливаем начальные задачи. */ }
    if (this.key.endsWith('.work')) return [];
    return [{ id: 1, title: 'Повторить компоненты', done: false }, { id: 2, title: 'Проверить сервисы', done: false }];
  }
  add(title: string) {
    if (title.trim()) this.todos.update(list => [...list, { id: this.nextId++, title: title.trim(), done: false }]);
  }
  toggle(id: number) { this.todos.update(list => list.map(t => t.id === id ? { ...t, done: !t.done } : t)); }
  remove(id: number) {
    this.todos.update(list => list.filter(t => t.id !== id));
    this.favorites.remove(id);
  }
}
