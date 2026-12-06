import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ClickCounter } from './01-click-counter/click-counter';
import { ShoppingList } from './02-shopping/shopping-list';
import { CounterA, CounterB } from './04-shared-counter/shared-counter';
import { AddToCart, CartView } from './05-cart/cart';
import { PersonalBoard, WorkBoard } from './06-favorites/boards';

@Component({ selector: 'app-root', imports: [PersonalBoard, WorkBoard, ClickCounter, ShoppingList, CounterA, CounterB, AddToCart, CartView],
  template: `<main><h1>Список задач</h1><personal-board /><work-board />
    <details><summary>Упражнения с пары</summary><click-counter /><shopping-list />
      <section><h2>Общий счётчик</h2><div class="grid"><counter-a /><counter-b /></div></section>
      <section><h2>Корзина покупок</h2><div class="grid"><add-to-cart /><cart-view /></div></section>
    </details></main>` })
class App {}
bootstrapApplication(App);
