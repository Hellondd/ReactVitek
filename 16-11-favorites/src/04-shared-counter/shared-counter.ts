import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CounterService {
  count = signal(0);
  increment() { this.count.update(n => n + 1); }
  decrement() { this.count.update(n => n - 1); }
  reset() { this.count.set(0); }
}
const controls = `<div class="row"><output>{{counter.count()}}</output>
  <button (click)="counter.increment()">+</button><button (click)="counter.decrement()">−</button>
  <button (click)="counter.reset()">Сбросить</button></div>`;
@Component({ selector: 'counter-a', template: '<h3>Счётчик A</h3>' + controls })
export class CounterA { counter = inject(CounterService); }
@Component({ selector: 'counter-b', template: '<h3>Счётчик B</h3>' + controls })
export class CounterB { counter = inject(CounterService); }
