import { Component } from '@angular/core';

@Component({ selector: 'click-counter', template: `<section><h2>Счётчик кликов</h2>
  <div class="row"><button (click)="count = count - 1">−1</button>{{count}}<button (click)="count = count + 1">+1</button></div>
  @if (count > 5) { <p>Вы кликнули много раз!</p> }
  @if (count < 0) { <p>Счётчик ушёл в минус</p> }</section>` })
export class ClickCounter { count = 0; }
