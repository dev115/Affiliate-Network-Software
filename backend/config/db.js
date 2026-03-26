const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'software'
});

db.connect(err => {
  if (err) throw err;
  console.log(' MySQL Connected db');
});


module.exports = db;
