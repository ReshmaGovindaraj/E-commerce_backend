const db = require("../db");

/* CREATE ORDER */
exports.createOrder = (data, cb) => {
  const sql =
    "INSERT INTO orders (userId, totalAmount, paymentStatus) VALUES (?, ?, ?)";
  db.query(sql, data, cb);
};

/* ADD ORDER ITEMS */
exports.addOrderItem = (data, cb) => {
  const sql =
    "INSERT INTO order_items (orderId, productId, quantity, price) VALUES (?, ?, ?, ?)";
  db.query(sql, data, cb);
};

/* GET USER ORDERS */
exports.getUserOrders = (userId, cb) => {
  db.query("SELECT * FROM orders WHERE userId=?", [userId], cb);
};

/* ADMIN: GET ALL ORDERS */
exports.getAllOrders = (cb) => {
  db.query("SELECT * FROM orders", cb);
};
