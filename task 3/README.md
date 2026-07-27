# Books REST API

Submission for **Task 3: Create a REST API to Manage a List of Books Using Node.js and Express** (Web Development Internship, Elevate Labs).

## What this is

A simple REST API built with Node.js and Express that performs CRUD operations on a list of books. Data is stored **in memory** (a plain JavaScript array) — no database is used, as required by the task brief. Restarting the server resets the data back to the seed values.

## Files

- `server.js` — the Express server and all route handlers
- `package.json` — project metadata and dependencies

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start
```

The server runs on **http://localhost:3000**.

## Book object shape

```json
{
  "id": 1,
  "title": "Clean Code",
  "author": "Robert C. Martin"
}
```

## Endpoints

| Method | Endpoint      | Description                          | Body                              |
|--------|---------------|---------------------------------------|------------------------------------|
| GET    | `/books`      | Get all books                        | —                                   |
| GET    | `/books/:id`  | Get a single book by id              | —                                   |
| POST   | `/books`      | Add a new book                       | `{ "title": "...", "author": "..." }` |
| PUT    | `/books/:id`  | Update a book's title and/or author  | `{ "title": "...", "author": "..." }` |
| DELETE | `/books/:id`  | Remove a book                        | —                                   |

### Status codes used

- `200 OK` — successful GET / PUT / DELETE
- `201 Created` — successful POST
- `400 Bad Request` — missing required fields in the body
- `404 Not Found` — book id doesn't exist, or route doesn't exist
- `500 Internal Server Error` — unexpected server error

## Testing with Postman

1. Open Postman and create a new request.
2. **GET all books**: `GET http://localhost:3000/books`
3. **Add a book**: `POST http://localhost:3000/books`, Body → raw → JSON:
   ```json
   { "title": "Refactoring", "author": "Martin Fowler" }
   ```
4. **Update a book**: `PUT http://localhost:3000/books/1`, Body → raw → JSON:
   ```json
   { "title": "The Pragmatic Programmer (20th Anniversary Edition)" }
   ```
5. **Delete a book**: `DELETE http://localhost:3000/books/1`

You can also test with `curl`:

```bash
curl http://localhost:3000/books

curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Refactoring","author":"Martin Fowler"}'

curl -X PUT http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title"}'

curl -X DELETE http://localhost:3000/books/1
```

## Concepts demonstrated

- REST API design (resource-based routes, correct HTTP verbs)
- Express routing (`app.get`, `app.post`, `app.put`, `app.delete`)
- Middleware (`express.json()` for parsing request bodies, a custom error handler, a 404 catch-all)
- JSON request/response handling
- Appropriate HTTP status codes for CRUD outcomes
