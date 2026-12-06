import { Component, inject, isDevMode, OnInit } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root', imports: [FormsModule],
  template: `<main><h1>Общий вход · Angular</h1><a [href]="react">Открыть React</a>
    @if (user) {
      <section><p>Вы вошли как {{user}}</p><button (click)="logout()" [disabled]="busy">Выйти</button></section>
    } @else {
      <form (ngSubmit)="login()"><label>Логин<input name="name" [(ngModel)]="name" required></label>
        <label>Пароль<input name="password" type="password" [(ngModel)]="password" required></label>
        <button [disabled]="busy || !password || !name">Войти</button></form>
    }
    @if (message) { <p role="alert">{{message}}</p> }</main>`
})
class App implements OnInit {
  private http = inject(HttpClient);
  react = isDevMode() ? 'http://localhost:5173/react/' : '/react/';
  user = '';
  name = 'student';
  password = '';
  message = '';
  busy = true;
  ngOnInit() {
    this.http.get<{name: string}>('/api/session').subscribe({
      next: data => { this.user = data.name; this.busy = false; },
      error: err => { this.busy = false; if (err.status !== 401) this.message = 'API недоступен'; }
    });
  }
  login() {
    this.busy = true;
    this.http.post<{name: string}>('/api/login', {name: this.name, password: this.password}).subscribe({
      next: data => { this.user = data.name; this.password = ''; this.message = ''; this.busy = false; },
      error: err => { this.message = err.status === 401 ? 'Проверь логин и пароль' : 'Проверь настройки API'; this.busy = false; }
    });
  }
  logout() {
    this.busy = true;
    this.http.post('/api/logout', {}).subscribe({
      next: () => { this.user = ''; this.busy = false; this.message = ''; },
      error: err => { this.busy = false; if (err.status === 401) this.user = ''; else this.message = 'Не удалось выйти'; }
    });
  }
}
bootstrapApplication(App, { providers: [provideHttpClient()] });
