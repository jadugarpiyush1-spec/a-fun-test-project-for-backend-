require('dotenv').config();

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('This is the about page.');
});

app.get('/users/:id', (req, res) => {
  res.json({ userId: req.params.id });
});

app.get('/search', (req, res) => {
  res.json({ searchTerm: req.query.term || '' });
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});