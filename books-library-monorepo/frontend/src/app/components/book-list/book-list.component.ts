import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BooksService } from '../../services/books.service';
import { BookCardComponent } from '../book-card/book-card.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { SearchResponse, BookDoc } from '../../models/book';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, BookCardComponent, SearchBarComponent],
  template: `
    <app-search-bar (queryChange)="onQuery($event)"></app-search-bar>

    <div *ngIf="loading" class="muted">Loading...</div>
    <div *ngIf="!loading && books.length === 0" class="muted">No results found.</div>

    <div class="grid">
      <app-book-card *ngFor="let b of books" [book]="b"></app-book-card>
    </div>
  `,
  styles: [`
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    .muted {
      color: #777;
      margin: 12px 0;
      text-align: center;
    }
  `]
})
export class BookListComponent {
  books: BookDoc[] = [];
  loading = false;

  constructor(private booksService: BooksService) {}

  onQuery(q: string) {
    this.loading = true;
    this.booksService.searchBooks(q).subscribe({
      next: (res: SearchResponse) => {
        this.books = res.docs || [];
        this.loading = false;
      },
      error: err => {
        console.error(' Error loading books:', err);
        this.loading = false;
      }
    });
  }
}
