// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // parse JSON bodies

// In-memory cards array (initial data matches your screenshots)
let cards = [
  { id: 1, suit: 'Hearts', value: 'Ace' },
  { id: 2, suit: 'Spades', value: 'King' },
  { id: 3, suit: 'Diamonds', value: 'Queen' },
];

let nextId = 4; // next auto-increment ID

// GET /cards - list all cards
app.get('/cards', (req, res) => {
  res.json(cards);
});

// GET /cards/:id - get a single card by ID
app.get('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const card = cards.find(c => c.id === id);
  if (!card) {
    return res.status(404).json({ error: `Card with ID ${id} not found` });
  }
  res.json(card);
});

// POST /cards - add a new card
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;
  if (!suit || !value) {
    return res.status(400).json({ error: 'Both "suit" and "value" fields are required.' });
  }
  const newCard = { id: nextId++, suit, value };
  cards.push(newCard);
  res.status(201).json(newCard); // 201 Created
});

// DELETE /cards/:id - delete a card by ID
app.delete('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = cards.findIndex(c => c.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Card with ID ${id} not found` });
  }
  const removed = cards.splice(index, 1)[0];
  res.json({
    message: `Card with ID ${id} removed`,
    card: removed
  });
});

// health
app.get('/', (req, res) => res.send('Playing Cards API is up. Try GET /cards'));

// start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
