// server.js
// Task 3: REST API to manage a list of books using Node.js and Express.
// Storage is in-memory (no database) as required by the task brief.

const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory "database" — an array of book objects {id, title, author}
let books = [
  { id: 1, title: 'The Pragmatic Programmer', author: 'David Thomas & Andrew Hunt' },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin' },
  { id: 3, title: 'You Don\'t Know JS', author: 'Kyle Simpson' },
];

// Keeps track of the next id to assign to a new book
let nextId = 4;

// Root route — simple welcome message, useful for a quick sanity check
app.get('/', (req, res) => {
  res.send('Books REST API is running. Try GET /books');
});

// GET /books — return all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id — return a single book by id (handy for testing, not required but useful)
app.get('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id, 10));

  if (!book) {
    return res.status(404).json({ error: `Book with id ${req.params.id} not found` });
  }

  res.status(200).json(book);
});

// POST /books — add a new book from the request body
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: 'Both "title" and "author" are required' });
  }

  const newBook = {
    id: nextId++,
    title,
    author,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id — update a book by id
app.put('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id, 10));

  if (!book) {
    return res.status(404).json({ error: `Book with id ${req.params.id} not found` });
  }

  const { title, author } = req.body;

  if (!title && !author) {
    return res.status(400).json({ error: 'Provide at least "title" or "author" to update' });
  }

  if (title) book.title = title;
  if (author) book.author = author;

  res.status(200).json(book);
});

// DELETE /books/:id — remove a book by id
app.delete('/books/:id', (req, res) => {
  const bookIndex = books.findIndex((b) => b.id === parseInt(req.params.id, 10));

  if (bookIndex === -1) {
    return res.status(404).json({ error: `Book with id ${req.params.id} not found` });
  }

  const [deletedBook] = books.splice(bookIndex, 1);
  res.status(200).json({ message: 'Book deleted successfully', book: deletedBook });
});

// Catch-all for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Basic error-handling middleware (e.g. catches malformed JSON bodies)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

app.listen(PORT, () => {
  console.log(`Books REST API listening on http://localhost:${PORT}`);
});
