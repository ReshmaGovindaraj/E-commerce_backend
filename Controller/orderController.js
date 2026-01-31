const Order = require("../Model/orderModel");
const db = require("../db");

/* PLACE ORDER (USER) */
exports.placeOrder = (req, res) => {
  const userId = req.user.id;

  // 1. Get cart items
  db.query(
    "SELECT c.productId, c.quantity, p.price FROM cart c JOIN products p ON c.productId=p.id WHERE c.userId=?",
    [userId],
    (err, items) => {
      if (err || items.length === 0)
        return res.status(400).json({ message: "Cart empty" });

      // 2. Calculate total
      let total = 0;
      items.forEach(i => (total += i.price * i.quantity));

      // 3. Create order
      Order.createOrder([userId, total, "PAID"], (err, result) => {
        if (err) return res.status(500).json(err);

        const orderId = result.insertId;

        // 4. Insert order items
        items.forEach(i => {
          Order.addOrderItem(
            [orderId, i.productId, i.quantity, i.price],
            () => {}
          );
        });

        // 5. Clear cart
        db.query("DELETE FROM cart WHERE userId=?", [userId]);

        res.json({ message: "Order placed successfully", orderId });
      });
    }
  );
};

/* USER ORDER HISTORY */
exports.getMyOrders = (req, res) => {
  Order.getUserOrders(req.user.id, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

/* ADMIN: ALL ORDERS */
exports.getAllOrders = (req, res) => {
  Order.getAllOrders((err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};
