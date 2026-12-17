require('dotenv').config();

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const sampleApiData = {
  id: 1,
  name: 'Express API',
  description: 'A sample object returned by an Express route.',
};

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('This is the about page.');
});

app.get('/api', (req, res) => {
  res.json(sampleApiData);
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