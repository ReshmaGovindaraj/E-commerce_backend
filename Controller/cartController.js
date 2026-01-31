const Cart = require("../Model/cartModel");

exports.addToCart = (req, res) => {
  Cart.add([req.user.id, req.body.productId], () =>
    res.json({ message: "Added to cart" })
  );
};
