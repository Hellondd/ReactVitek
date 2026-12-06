import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NoteService } from './note.service';

@Component({ imports: [ReactiveFormsModule], template: `<h1>Новая заметка</h1>
  <form [formGroup]="noteForm" (ngSubmit)="onSubmit()">
    <label>Заголовок<input formControlName="title"></label>
    @if (title.invalid && title.touched) { <p role="alert">{{title.hasError('required') ? 'Введите заголовок' : 'Минимум 3 символа'}}</p> }
    <label>Текст<textarea formControlName="text"></textarea></label>
    @if (text.invalid && text.touched) { <p role="alert">{{text.hasError('required') ? 'Введите текст' : 'Минимум 5 символов'}}</p> }
    <button [disabled]="noteForm.invalid || saving">Сохранить</button>
    @if (successMessage) { <p class="success" role="status">{{successMessage}}</p> }
    @if (errorMessage) { <p role="alert">{{errorMessage}}</p> }
  </form>` })
export class NoteFormComponent {
  private service = inject(NoteService);
  noteForm = inject(FormBuilder).nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    text: ['', [Validators.required, Validators.minLength(5)]],
  });
  get title() { return this.noteForm.controls.title; }
  get text() { return this.noteForm.controls.text; }
  saving = false;
  successMessage = '';
  errorMessage = '';
  onSubmit() {
    if (this.noteForm.invalid) { this.noteForm.markAllAsTouched(); return; }
    if (this.saving) return;
    this.saving = true; this.successMessage = ''; this.errorMessage = '';
    this.service.addNote(this.noteForm.getRawValue()).subscribe({
      next: () => { this.noteForm.reset(); this.saving = false; this.successMessage = 'Заметка создана'; },
      error: () => { this.saving = false; this.errorMessage = 'Не удалось создать заметку'; }
    });
  }
}
