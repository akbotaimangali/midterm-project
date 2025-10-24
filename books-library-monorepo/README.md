# Books Library 


A full-stack book search and favorites application built with
Angular (frontend) and Django REST Framework (backend).

Structure
books-library-monorepo/
├── frontend/   - Angular app (standalone components, RxJS live search)
└── backend/    - Django + DRF API (/api/search, /api/favorites)

Frontend (Angular)
Run the frontend:
cd frontend
npm install -g @angular/cli
npm install
ng serve --open


Features:

Live search using RxJS (debounceTime, map, distinctUntilChanged)

Add and delete favorites (stored in LocalStorage or via Django)

Clean, responsive UI with standalone Angular components

Backend (Django REST Framework)
Run the backend:
cd backend
python -m venv .venv

# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000

API Endpoints
Endpoint	Method	Description
/api/search?q=harry	GET	Search books via OpenLibrary API
/api/favorites/	GET / POST	Get or add a favorite
/api/favorites/<id>/	DELETE	Delete a favorite by ID

Example POST request

{
  "work_id": "OL45883W",
  "title": "Book title",
  "authors": "Author 1, Author 2",
  "cover_url": "https://covers.openlibrary.org/b/id/12345-M.jpg"
}


CORS is enabled for communication between Angular and Django.

API Usage Options

You can use two ways to fetch data in this project:

Option 1 — Through Django REST API

Your Angular frontend communicates with your backend,
and Django fetches data from OpenLibrary.

Advantages:

Centralized control over API

Easier error handling and logging

Suitable for full-stack architecture

private readonly API = 'http://127.0.0.1:8000/api';
this.http.get(`${this.API}/search?q=harry`);

Option 2 — Directly from OpenLibrary.org

Angular app directly requests data from the OpenLibrary public API.
No backend is required.

Advantages:

Simpler setup

Works with only the frontend

private readonly OPENLIB_API = 'https://openlibrary.org';
this.http.get(`${this.OPENLIB_API}/search.json?q=harry`);


Both approaches are implemented —
you can choose Django + Angular (full-stack) or Angular only (frontend-only).

Run Both Together
# Terminal 1
cd backend
python manage.py runserver 8000

# Terminal 2
cd frontend
ng serve --open


Frontend - http://localhost:4200

Backend - http://127.0.0.1:8000