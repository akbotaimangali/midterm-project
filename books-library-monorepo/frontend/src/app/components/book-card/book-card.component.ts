import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookDoc } from '../../models/book';
import { BooksService } from '../../services/books.service';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <img [src]="booksService.coverUrl(book.cover_i)" alt="Cover" class="cover" />
      <h3>{{ book.title }}</h3>
      <p class="author">{{ book.author_name?.join(', ') }}</p>

      <div class="buttons">
        <button class="button primary" (click)="addFavorite()"> Add to Favorites</button>
        <button class="button delete" (click)="deleteFavorite()"> Delete</button>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: #fff9f2;
      border-radius: 16px;
      padding: 12px;
      text-align: center;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      transition: transform 0.2s ease;
    }
    .card:hover {
      transform: translateY(-4px);
    }
    .cover {
      width: 100%;
      height: 300px;
      object-fit: cover;
      border-radius: 12px;
      background: #eee;
      margin-bottom: 8px;
    }
    .author {
      color: #7a6b5b;
      font-size: 0.9rem;
    }
    .buttons {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 10px;
    }
    .button {
      border: none;
      border-radius: 8px;
      padding: 8px 12px;
      cursor: pointer;
      transition: 0.2s;
      color: white;
    }
    .button.primary {
      background-color: #c89666;
    }
    .button.primary:hover {
      background-color: #b57c4d;
    }
    .button.delete {
      background-color: #e76f51;
    }
    .button.delete:hover {
      background-color: #d85a3d;
    }
  `]
})
export class BookCardComponent {
  @Input() book!: BookDoc;

  constructor(public booksService: BooksService) {}

  addFavorite() {
    this.booksService.addToFavorites(this.book).subscribe({
      next: () => alert('✅ Added to Favorites!'),
      error: err => console.error(' Error adding favorite:', err)
    });
  }

  deleteFavorite() {
    const id = prompt('Enter favorite ID to delete:');
    if (id) {
      this.booksService.deleteFavorite(+id).subscribe({
        next: () => alert(' Deleted from Favorites!'),
        error: err => console.error(' Error deleting favorite:', err)
      });
    }
  }
}
