const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.listen(PORT, () => {
  console.log(`SHOPLEFT server running on http://localhost:${PORT}`);
});

// GET routes
app.get('/products', (req, res) => {
  res.json({ message: 'This is the GET product path' });
});

app.get('/users', (req, res) => {
  res.json({ message: 'this is the GET user path' });
});

// POST routes
app.post('/products', (req, res) => {
  res.json({ message: 'This is the POST product path and something was added' });
});

app.post('/users', (req, res) => {
  res.json({ message: 'this is the POST user path and something was added' });
});

//PATCH routes
app.patch('/products', (req, res) => {
  res.json({ message: 'This is the PATCH product path and something was updated' });
});

app.patch('/users', (req, res) => {
  res.json({ message: 'this is the PATCH user path and something was updated' });
});

//PUT routes
app.put('/products', (req, res) => {
  res.json({ message: 'This is the PUT product path and something was updated' });
});

app.put('/users', (req, res) => {
  res.json({ message: 'this is the PUT user path and something was updated' });
});


// DELETE routes
app.delete('/products', (req, res) => {
  res.json({ message: 'This is the DELETE product path and something was deleted' });
});

app.delete('/users', (req, res) => {
  res.json({ message: 'this is the DELETE user path and something was deleted' });
});