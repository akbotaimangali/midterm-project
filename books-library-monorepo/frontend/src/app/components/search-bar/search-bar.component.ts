import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map } from 'rxjs'; //  импорт

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="header">
      <input class="input" [placeholder]="'Search books by title, author, subject…'"
             [formControl]="searchControl" />
      <button class="button" (click)="clear()">Clear</button>
    </div>
  `
})
export class SearchBarComponent {
  @Output() queryChange = new EventEmitter<string>();
  searchControl = new FormControl('', { nonNullable: true });

  constructor() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        map(v => v.trim())
      )
      .subscribe(v => this.queryChange.emit(v));
  }

  clear() {
    this.searchControl.setValue('');
  }
}

