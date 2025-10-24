import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { SearchResponse } from '../models/book';

@Injectable({ providedIn: 'root' })
export class BooksService {
  private readonly API = 'http://127.0.0.1:8000/api'; // Django backend

  constructor(private http: HttpClient) {}

  
  searchBooks(q: string): Observable<SearchResponse> {
    if (!q || q.trim().length === 0) {
      return of({ numFound: 0, docs: [] });
    }

    return this.http
      .get<SearchResponse>(`${this.API}/search?q=${encodeURIComponent(q)}`)
      .pipe(
        map(res => (res && Array.isArray(res.docs) ? res : { numFound: 0, docs: [] })),
        catchError(() => of({ numFound: 0, docs: [], error: true }))
      );
  }

  
  addToFavorites(book: any): Observable<any> {
    const body = {
      work_id: book.key?.split('/').pop(),
      title: book.title,
      authors: (book.author_name || []).join(', '),
      cover_url: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : 'https://placehold.co/400x600?text=No+Cover'
    };
    return this.http.post(`${this.API}/favorites/`, body);
  }

  
  getFavorites(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/favorites/`);
  }

  
  deleteFavorite(id: number): Observable<any> {
    return this.http.delete(`${this.API}/favorites/${id}/`);
  }

  
  coverUrl(cover_i?: number, size: 'S' | 'M' | 'L' = 'M'): string {
    return cover_i
      ? `https://covers.openlibrary.org/b/id/${cover_i}-${size}.jpg`
      : 'https://placehold.co/400x600?text=No+Cover';
  }
}
