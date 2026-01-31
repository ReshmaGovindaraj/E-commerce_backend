const Product = require("../Model/productModel");

exports.add = (req, res) => {
  Product.create(
    [req.body.name, req.body.price, req.body.stock],
    err => err ? res.status(500).json(err) : res.json({ message: "Added" })
  );
};

exports.view = (req, res) => {
  Product.getAll((_, data) => res.json(data));
};

exports.remove = (req, res) => {
  Product.delete(req.params.id, () =>
    res.json({ message: "Deleted" })
  );
};
