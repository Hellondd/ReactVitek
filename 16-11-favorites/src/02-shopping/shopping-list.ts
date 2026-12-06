import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({ selector: 'shopping-list', imports: [FormsModule], styles: ['.done { text-decoration: line-through; }'],
  template: `<section><h2>Список покупок</h2><form (ngSubmit)="add()"><label>Покупка<input name="name" [(ngModel)]="name"></label>
    <button [disabled]="!name.trim()">Добавить покупку</button></form>
    @for (item of items; track item.id) {
      <label class="row" [class.done]="item.done"><input type="checkbox" [(ngModel)]="item.done">{{item.name}}</label>
    } @empty { <p>Список покупок пуст</p> }
    <p>Выполнено {{completed}} из {{items.length}}</p></section>` })
export class ShoppingList {
  items: { id: number; name: string; done: boolean }[] = [];
  name = '';
  private nextId = 1;
  get completed() { return this.items.filter(item => item.done).length; }
  add() {
    if (!this.name.trim()) return;
    this.items.push({ id: this.nextId++, name: this.name.trim(), done: false });
    this.name = '';
  }
}
