const connection = require('../database/connection');
const express = require('express');
const cors = require('cors');

const corsURLS = {
  origin: [
    'https://bookena.ir'
  ]
};

const app = express();
app.use(cors(corsURLS));
const PORT = 5252;

app.get('/api/products/:id?', (req, res) => {
  const productId = req.params.id;
  const filterType = req.query.q;

  // Use parameterized queries to avoid SQL injection
  let query = 'SELECT * FROM tblproducts';
  let queryParams = [];

  if (productId) {
    query += ' WHERE id = ? LIMIT 1;';
    queryParams = [...queryParams, productId];
  } else if (filterType) {
    query += ' WHERE genre = ?';
    queryParams = [...queryParams, filterType];
  }

  connection.query(query, queryParams, (err, results) => {
    if (err) {
      console.error('Failed to fetch data:', err);
      return res.status(500).json({ error: 'Database query failed!' });
    }
    res.json(productId ? results[0] : results);
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on https://bookena.ir:${PORT}`);
});
