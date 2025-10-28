
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());


let books = [
  { id: 1, title: 'Clean Code', author: 'Robert Martin', price: 20.5 },
  { id: 2, title: 'You Don’t Know JS', author: 'Kyle Simpson', price: 12.3 },
];


app.get('/', (req, res) => {
  res.send('📘 Books REST API is running ✅');
});


app.get('/books', (req, res) => {
  res.json(books);
});


app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ message: '❌ Book not found' });
  res.json(book);
});


app.post('/books', (req, res) => {
  const { title, author, price } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: '❗ title & author are required' });
  }
  const id = books.length ? Math.max(...books.map(b => b.id)) + 1 : 1;
  const newBook = { id, title, author, price: Number(price) || 0 };
  books.push(newBook);
  res.status(201).json(newBook);
});


app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ message: '❌ Book not found' });

  const { title, author, price } = req.body;
  books[index] = {
    ...books[index],
    title: title || books[index].title,
    author: author || books[index].author,
    price: price !== undefined ? Number(price) : books[index].price,
  };

  res.json(books[index]);
});


app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const initialLength = books.length;
  books = books.filter(b => b.id !== id);
  if (books.length === initialLength) {
    return res.status(404).json({ message: '❌ Book not found' });
  }
  res.status(204).send();
});


app.listen(PORT, () => console.log(` Server running on: http://localhost:${PORT}`));
