import { Component, OnInit, inject } from '@angular/core';
import { Note, NoteService } from './note.service';

@Component({ template: `<h1>Заметки</h1>
  @if (errorMessage) { <p role="alert">{{errorMessage}}</p> }
  @if (isLoading) { <p role="status">Загрузка...</p> }
  @else if (loadFailed) { <button (click)="load()">Повторить</button> }
  @else {
    @for (note of notes; track note.id) {
      <article><h2>{{note.title}}</h2><p>{{note.text}}</p>
        <button [disabled]="pending.has(note.id)" (click)="remove(note.id)">Удалить</button></article>
    } @empty { <p>Заметок нет</p> }
  }` })
export class NotesListComponent implements OnInit {
  private service = inject(NoteService);
  notes: Note[] = [];
  isLoading = true;
  loadFailed = false;
  errorMessage = '';
  pending = new Set<number>();
  ngOnInit() { this.load(); }
  load() {
    this.isLoading = true; this.loadFailed = false; this.errorMessage = '';
    this.service.getNotes().subscribe({
      next: notes => { this.notes = notes; this.isLoading = false; },
      error: () => { this.isLoading = false; this.loadFailed = true; this.errorMessage = 'Не удалось загрузить заметки'; }
    });
  }
  remove(id: number) {
    this.pending.add(id); this.errorMessage = '';
    this.service.deleteNote(id).subscribe({
      next: () => { this.notes = this.notes.filter(note => note.id !== id); this.pending.delete(id); },
      error: () => { this.errorMessage = 'Не удалось удалить заметку'; this.pending.delete(id); }
    });
  }
}
