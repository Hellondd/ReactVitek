import { Component, inject } from '@angular/core';
import { FavoritesService } from './favorites.service';

@Component({ selector: 'favorites-counter', template: '<p aria-live="polite">В избранном: {{ favorites.getCount() }}</p>' })
export class FavoritesCounter { favorites = inject(FavoritesService); }
