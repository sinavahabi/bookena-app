const mysql = require('mysql2');

// Create connection to database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'nodejs',
  password: 'PlutoSays@hi_8TiMes',
  database: 'bookena',
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Successfully connected to database!');
});

module.exports = connection;