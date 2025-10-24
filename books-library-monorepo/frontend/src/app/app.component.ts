import { Component } from '@angular/core';
import { BookListComponent } from './components/book-list/book-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BookListComponent],
  template: `
    <div class="container">
      <header class="header">
        <h1>Books Library</h1>
        <p>since 2025</p>
      </header>

      <app-book-list></app-book-list>
    </div>
  `,
  styles: [`
    .container {
      background-color: #f5ecdf;
      min-height: 100vh;
      padding: 40px;
    }

    .header {
      text-align: center;
      margin-bottom: 30px;
    }

    .header h1 {
      font-size: 3rem;
      font-weight: 700;
      color: #3b2b18;
      margin-bottom: 8px;
    }

    .header p {
      font-size: 1.2rem;
      color: #6b6255;
    }
  `]
})
export class AppComponent {}
