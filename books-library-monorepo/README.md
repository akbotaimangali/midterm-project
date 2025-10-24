# Books Library — Monorepo (Angular + Django DRF)

## Structure
- `frontend/` — Angular app (standalone components, RxJS live search)
- `backend/` — Django + DRF API with endpoints: `/api/search`, `/api/favorites`

---

## Frontend (Angular)
```bash
cd frontend
npm i -g @angular/cli
npm i
ng serve --open
```

## Backend (Django DRF)
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

### API
- `GET http://127.0.0.1:8000/api/search?q=harry` — proxy to Open Library search
- `GET http://127.0.0.1:8000/api/favorites`
- `POST http://127.0.0.1:8000/api/favorites` JSON:
  ```json
  {"work_id":"OL45883W","title":"Book title","authors":"Author 1, Author 2","cover_url":"https://..."}
  ```
- `DELETE http://127.0.0.1:8000/api/favorites/1`

CORS is enabled for development.

---

## (Optional) Use backend from Angular instead of direct Open Library
1) In `frontend/src/app/services/books.service.ts`, replace the `API`:
```ts
private readonly API = 'http://127.0.0.1:8000/api';
searchBooks(q: string) {
  // use /api/search
  return this.http.get<SearchResponse>(`${this.API}/search`, { params: { q } })...
}
```
2) Run both servers: Angular on `4200`, Django on `8000`.
3) Now your frontend uses your backend — perfect for the bonus points.
