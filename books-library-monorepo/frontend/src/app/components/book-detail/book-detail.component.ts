import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BooksService } from '../../services/books.service';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <button class="back" (click)="goBack()">← Back</button>

      <div class="card" *ngIf="book">
        <img
          class="cover"
          [src]="coverUrl"
          [alt]="book?.title || 'No Cover'"
        />

        <div class="info">
          <h1>{{ book?.title }}</h1>

          <p class="author" *ngIf="book?.author_name?.length">
            <strong>Author:</strong> {{ book?.author_name.join(', ') }}
          </p>

          <p *ngIf="book?.first_publish_year">
            <strong>First published:</strong> {{ book?.first_publish_year }}
          </p>

          <div class="desc">
            <strong>Description:</strong>
            <p *ngIf="description; else noDesc">{{ description }}</p>
            <ng-template #noDesc>
              <p class="muted">No detailed description available.</p>
            </ng-template>
          </div>

          <button class="fav-btn" (click)="addToFavorites()"> Add to Favorites</button>
          <p *ngIf="added" class="success">Book added to favorites!</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 2rem; }
    .back {
      background: #d2b48c;
      border: none;
      color: #fff;
      padding: 8px 14px;
      border-radius: 10px;
      cursor: pointer;
      margin-bottom: 1rem;
      transition: 0.2s ease;
    }
    .back:hover { background: #b8916f; }
    .card {
      display: flex;
      align-items: flex-start;
      gap: 2rem;
      background: #f4e4c1;
      padding: 1.5rem;
      border-radius: 16px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }
    .cover {
      width: 220px;
      height: 320px;
      object-fit: cover;
      border-radius: 12px;
      background: #ddd;
    }
    .info h1 {
      margin: 0 0 1rem 0;
      font-size: 1.8rem;
      color: #4a3218;
    }
    .author { font-style: italic; }
    .desc { margin-top: 1rem; line-height: 1.5; color: #4b3b2b; }
    .muted { color: #7a6a58; }
    .fav-btn {
      margin-top: 1rem;
      background: #c48a5b;
      color: white;
      border: none;
      padding: 10px 16px;
      border-radius: 10px;
      cursor: pointer;
      transition: 0.2s ease;
    }
    .fav-btn:hover { background: #b1744b; }
    .success {
      margin-top: 10px;
      color: #2d6a4f;
      font-weight: 600;
    }
  `]
})
export class BookDetailComponent {
  book: any;
  coverUrl = 'https://placehold.co/400x600?text=No+Cover';
  description = '';
  added = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private booksService: BooksService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      const stateBook = history.state['book'];

      if (stateBook) {
        this.book = stateBook;
        this.coverUrl = this.booksService.coverUrl(this.book.cover_i, 'L');
        console.log('Book key:', this.book.key);
        this.loadDescription(this.book.key);
      } else {
        this.book = { title: 'Unknown book', key: id };
      }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  addToFavorites() {
    this.booksService.addToFavorites(this.book);
    this.added = true;
  }

  loadDescription(key: string) {
    if (!key) return;
    // Проверяем формат ключа
    const cleanKey = key.includes('/works/') ? key : `/works/${key}`;

    console.log('Fetching description for:', cleanKey);

    this.booksService.getBookDescription(cleanKey).subscribe({
      next: (desc) => {
        console.log('Description:', desc);
        this.description = desc || 'No description available.';
      },
      error: (err) => {
        console.error(' Failed to load description:', err);
        this.description = 'No description available.';
      }
    });
  }
}
