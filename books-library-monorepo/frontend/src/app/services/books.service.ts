import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { SearchResponse } from '../models/book';

@Injectable({ providedIn: 'root' })
export class BooksService {
  private readonly OPENLIB_API = 'https://openlibrary.org'; 

  constructor(private http: HttpClient) {}

  
  searchBooks(q: string): Observable<SearchResponse> {
    if (!q || q.trim().length === 0) {
      return of({ numFound: 0, docs: [] });
    }

    return this.http
      .get<SearchResponse>(`${this.OPENLIB_API}/search.json?q=${encodeURIComponent(q)}`)
      .pipe(
        map(res => (res && Array.isArray(res.docs) ? res : { numFound: 0, docs: [] })),
        catchError(() => of({ numFound: 0, docs: [], error: true }))
      );
  }

  
  getBookDescription(workKey: string): Observable<string> {
    
    const cleanKey = workKey.replace('/works/', '');

    return this.http.get<any>(`${this.OPENLIB_API}/works/${cleanKey}.json`).pipe(
      map(res => {
        if (res.description) {
          
          return typeof res.description === 'string'
            ? res.description
            : res.description.value;
        }
        return 'No description available.';
      }),
      catchError(() => of('No description available.'))
    );
  }


  addToFavorites(book: any): void {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    favorites.push(book);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    alert('✅ Added to Favorites!');
  }

  
  getFavorites(): any[] {
    return JSON.parse(localStorage.getItem('favorites') || '[]');
  }

  
  deleteFavorite(key: string): void {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    favorites = favorites.filter((b: any) => b.key !== key);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    alert('🗑️ Deleted from Favorites!');
  }


  coverUrl(cover_i?: number, size: 'S' | 'M' | 'L' = 'M'): string {
    return cover_i
      ? `https://covers.openlibrary.org/b/id/${cover_i}-${size}.jpg`
      : 'https://placehold.co/400x600?text=No+Cover';
  }
}
