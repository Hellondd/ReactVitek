import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Note { id: number; title: string; text: string; }

@Injectable({ providedIn: 'root' })
export class NoteService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/notes';
  getNotes(): Observable<Note[]> { return this.http.get<Note[]>(this.url); }
  addNote(note: Omit<Note, 'id'>): Observable<Note> { return this.http.post<Note>(this.url, note); }
  deleteNote(id: number): Observable<void> { return this.http.delete<void>(this.url + '/' + id); }
}
