const mysql = require('mysql2');

const db2 = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'broker'
});


db2.connect(err => {
  if (err) throw err;
  console.log(' MySQL Connected db2');
});

module.exports = db2;