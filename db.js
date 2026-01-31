const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "tiger",
  database: "clothing_store"
});

db.connect(err => {
  if (err) console.log(err);
  else console.log("MySQL connected");
});

module.exports = db;
