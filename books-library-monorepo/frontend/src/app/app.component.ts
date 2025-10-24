import { Component } from '@angular/core';
import { BookListComponent } from './components/book-list/book-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BookListComponent],
  template: `
    <div class="container">
      
      <nav class="navbar">
        <div class="logo"> Books Library</div>
        <div class="links">
          <a href="#" class="link active">Home</a>
          <a href="#" class="link">Favorites</a>
          <a href="#" class="link">About</a>
        </div>
      </nav>

      
      <app-book-list></app-book-list>

   
      <footer class="footer">
        <p>Made by <strong>Akbota Imangali</strong> </p>
      </footer>
    </div>
  `,
  styles: [`
    .container {
      background-color: #f5ecdf;
      min-height: 100vh;
      padding: 0 50px 40px 50px;
      display: flex;
      flex-direction: column;
    }


    .navbar {
      position: sticky;
      top: 0;
      z-index: 10;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #c9a074;
      padding: 22px 40px;
      border-radius: 18px;
      box-shadow: 0 5px 12px rgba(0, 0, 0, 0.15);
      margin: 30px 0 40px;
    }

    .logo {
      font-weight: 700;
      font-size: 1.7rem;
      color: #3b2f2f;
    }

    .links {
      display: flex;
      gap: 22px;
    }

    .link {
      color: #fff;
      background: #9c6842;
      padding: 10px 20px;
      border-radius: 10px;
      text-decoration: none;
      font-weight: 500;
      font-size: 1rem;
      transition: 0.2s;
    }

    .link:hover {
      background: #8a5634;
    }

    .link.active {
      background: #75452b;
      font-weight: 600;
    }

    
    .footer {
      text-align: center;
      margin-top: 60px;
      font-size: 0.95rem;
      color: #6f6455;
    }
  `]
})
export class AppComponent {}
