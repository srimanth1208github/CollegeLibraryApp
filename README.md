# CollegeLibraryApp

A small college library catalog with a Spring Boot REST API and a React frontend.
Books are stored in a local H2 database.

## Run locally

Requirements: Java 17 and Node.js 20.19+ or 22.12+.

1. Start the API: `./gradlew bootRun` (Windows: `gradlew.bat bootRun`).
2. In another terminal, run `cd frontend`, `npm install`, and `npm run dev`.
3. Open the URL printed by Vite (normally http://localhost:5173).

Vite proxies `/api` requests to the backend on port 8080. The database is
stored in `data/` relative to the backend's working directory; keep this
directory to retain the catalog across restarts.

## API

- `GET /api/books` lists books.
- `GET /api/books/{id}` retrieves a book.
- `POST /api/books` adds a book with JSON `{"title":"...", "author":"..."}`.
- `DELETE /api/books/{id}` removes a book.

Titles and authors are required and limited to 255 characters. This example
does not provide authentication or authorization and is intended for local use.

Run backend tests with `./gradlew test`. Run frontend checks with
`cd frontend && npm run lint && npm run build`.
