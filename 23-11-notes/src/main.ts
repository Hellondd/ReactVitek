import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { RouterLink, RouterOutlet, provideRouter } from '@angular/router';
import { routes } from './app.routes';

@Component({ selector: 'app-root', imports: [RouterLink, RouterOutlet], templateUrl: './app.component.html' })
class App {}
bootstrapApplication(App, { providers: [provideHttpClient(), provideRouter(routes)] });
