import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private ids = signal(new Set<number>());
  isFavorite(id: number) { return this.ids().has(id); }
  getCount() { return this.ids().size; }
  toggle(id: number): void {
    this.ids.update(current => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  remove(id: number): void { if (this.isFavorite(id)) this.toggle(id); }
}
