import { Component, inject } from '@angular/core';
import { filters, Filter } from './03-filter/filters';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { FavoritesService } from './favorites.service';

@Component({ selector: 'todo-list', imports: [FormsModule],
  styles: ['.active { outline: 3px solid #d59c37; } .filled { background: #ffe198; color: #402d10; } .done { text-decoration: line-through; }'],
  template: `<form (ngSubmit)="add()"><label>Новая задача<input name="title" [(ngModel)]="title"></label>
    <button [disabled]="!title.trim()">Добавить</button></form>
    <nav>@for (item of filters; track item.id) { <button [class.active]="filter === item.id" [attr.aria-pressed]="filter === item.id" (click)="filter = item.id">{{item.label}}</button> }</nav>
    @for (todo of filteredTodos; track todo.id) {
      <article class="row"><input type="checkbox" [attr.aria-label]="todo.title" [checked]="todo.done" (change)="service.toggle(todo.id)">
        <span [class.done]="todo.done">{{todo.title}}</span>
        <button [class.filled]="favorites.isFavorite(todo.id)" [attr.aria-pressed]="favorites.isFavorite(todo.id)"
          [attr.aria-label]="'Избранное: ' + todo.title" (click)="favorites.toggle(todo.id)">{{favorites.isFavorite(todo.id) ? '★' : '☆'}}</button>
        <button (click)="service.remove(todo.id)">Удалить</button></article>
    } @empty { <p>Пока нет задач</p> }`
})
export class TodoList {
  service = inject(TodoService);
  favorites = inject(FavoritesService);
  filters = filters;
  filter: Filter = 'all';
  get filteredTodos() {
    return this.service.todos().filter(t => this.filter === 'all' || t.done === (this.filter === 'done'));
  }
  title = '';
  add() { this.service.add(this.title); this.title = ''; }
}
