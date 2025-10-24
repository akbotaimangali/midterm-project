# Books Library (Angular)

A minimal, **standalone-components** Angular app that demos:
- 4 binding types (interpolation, property, event, two-way via FormControl)
- HttpClient service to **Open Library** search API
- RxJS live search (`debounceTime`, `distinctUntilChanged`, `switchMap`, `shareReplay`)
- Basic routing: list and detail

## Run locally

```bash
npm i -g @angular/cli
npm i
ng serve --open
```

> Node 18+ recommended. If Angular CLI warns about versions, run `npm i` once more.

## Structure

- `src/app/components/search-bar` — emits query via `FormControl.valueChanges`
- `src/app/components/book-list` — subscribes to results$, shows skeletons while loading, filter: only-with-cover
- `src/app/components/book-card` — renders a single book card, link to details page
- `src/app/components/book-detail` — simple placeholder to extend on defense (add more fields from Works API)
- `src/app/services/books.service.ts` — HttpClient to Open Library + cover URL helper
- `src/app/models/book.ts` — interfaces for search response

## Grading checklist

- ✅ 3+ components (SearchBar, BookList, BookCard, Detail)  
- ✅ 4 bindings (interpolation, property, event, two-way)  
- ✅ Service + HttpClient + error handling  
- ✅ Observables + RxJS live search  
- ✅ Ready for live modification (add filter, toggle, etc.)

## Bonus ideas (post-defense)

- Use Works API for details
- Favorites with localStorage
- Pagination
- Angular Material styling or Tailwind
- Backend (NestJS/Express/Django) as proxy and favorites store
