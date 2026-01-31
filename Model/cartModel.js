const db = require("../db");

exports.add = (d, cb) =>
  db.query("INSERT INTO cart (userId,productId) VALUES (?,?)", d, cb);
