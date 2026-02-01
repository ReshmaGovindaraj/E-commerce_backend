const db = require("../db");

exports.create = (d, cb) =>
  db.query(
    "INSERT INTO products (name,price,stock) VALUES (?,?,?)",
    d,
    cb
  );

exports.getAll = cb => db.query("SELECT * FROM products", cb);
exports.delete = (id, cb) =>
  db.query("DELETE FROM products WHERE id=?", [id], cb);


exports.update = (data, cb) =>
  db.query(
    "UPDATE products SET name=?, price=?, stock=? WHERE id=?",
    data,
    cb
  );
