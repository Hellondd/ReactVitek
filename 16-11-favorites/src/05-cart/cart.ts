import { Component, Injectable, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface CartItem { id: number; name: string; price: number; quantity: number; }
@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>([]);
  private nextId = 1;
  getItems() { return [...this.items()]; }
  addItem(name: string, price: number) {
    const title = name.trim();
    if (!title || !Number.isFinite(price) || price <= 0) return;
    this.items.update(items => {
      const match = items.find(i => i.name.toLowerCase() === title.toLowerCase());
      if (match) return items.map(i => i.id === match.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...items, { id: this.nextId++, name: title, price, quantity: 1 }];
    });
  }
  removeItem(id: number) { this.items.update(items => items.filter(i => i.id !== id)); }
  clear() { this.items.set([]); }
  getTotal() { return this.items().reduce((sum, i) => sum + Math.round(i.price * 100) * i.quantity, 0) / 100; }
}
@Component({ selector: 'add-to-cart', imports: [FormsModule], template: `
  <form (ngSubmit)="submit()"><label>Название товара<input name="name" [(ngModel)]="name"></label>
    <label>Цена, ₽<input name="price" type="number" min=".01" step=".01" [(ngModel)]="price"></label>
    <button [disabled]="!name.trim() || !price || price <= 0">В корзину</button></form>` })
export class AddToCart {
  private service = inject(CartService);
  name = '';
  price: number | null = null;
  submit() {
    if (this.price === null) return;
    this.service.addItem(this.name, this.price);
    this.name = ''; this.price = null;
  }
}
@Component({ selector: 'cart-view', template: `<article><h3>Состав корзины</h3>
  @for (item of cart.getItems(); track item.id) {
    <p>{{item.name}} · {{item.price}} ₽ × {{item.quantity}} <button (click)="cart.removeItem(item.id)">Убрать</button></p>
  } @empty { <p>Корзина пуста</p> }
  <p>Итого {{cart.getTotal()}} ₽</p><button [disabled]="!cart.getItems().length" (click)="cart.clear()">Очистить корзину</button></article>` })
export class CartView { cart = inject(CartService); }
