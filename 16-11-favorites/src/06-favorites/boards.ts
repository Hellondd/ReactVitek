import { Component } from '@angular/core';
import { FavoritesCounter } from '../favorites-counter.component';
import { TodoList } from '../todo-list.component';
import { TodoService, LIST_KEY } from '../todo.service';
import { FavoritesService } from '../favorites.service';

@Component({ selector: 'personal-board', imports: [TodoList, FavoritesCounter],
  providers: [TodoService, FavoritesService, { provide: LIST_KEY, useValue: 'personal' }],
  template: '<section><h2>Личные дела</h2><favorites-counter /><todo-list /></section>' })
export class PersonalBoard {}
@Component({ selector: 'work-board', imports: [TodoList, FavoritesCounter],
  providers: [TodoService, FavoritesService, { provide: LIST_KEY, useValue: 'work' }],
  template: '<section><h2>Рабочие дела</h2><favorites-counter /><todo-list /></section>' })
export class WorkBoard {}
