const connection = require('../database/connection');
const express = require('express');
const cors = require('cors');

const corsURLS = {
    origin: [
        'https://bookena.ir'
    ]
};

const app = express();
const PORT = 6363;
app.use(cors(corsURLS));
app.use(express.json());

app.get('/api/users/:id?', (req, res) => {
    const userId = req.params.id;
    let query = 'SELECT * FROM tblusers';
    let queryParams = [];

    if (userId) {
        query += ' WHERE id = ? LIMIT 1;'
        queryParams = [...queryParams, userId];
    }

    connection.query(query, queryParams, (err, results) => {
        if (err) {
            console.error('Failed to fetch data:', err);
            return res.status(500).json({ error: 'Database query failed!' });
        }
        res.json(userId ? results[0] : results);
    });
});

app.post('/api/users', (req, res) => {
    const { name, lastName, phone, password, cartId } = JSON.parse(req.body.body);
    const query = 'INSERT INTO tblusers (name, lastName, phone, password, cartId) VALUES (?, ?, ?, ?, ?)';

    connection.query(query, [name, lastName, phone, password, cartId], (err, result) => {
        if (err) {
            console.error('Failed to insert user:', err);
            return res.status(500).json({ error: 'Database insertion failed!' });
        }
        res.status(201).json({ success: 'User registered successfully!' });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on https://bookena.ir:${PORT}`);
});