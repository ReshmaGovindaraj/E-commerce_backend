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


exports.update = (req, res) => {
  const { name, price, stock } = req.body;
  const productId = req.params.id;

  Product.update(
    [name, price, stock, productId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Product not found" });

      res.json({ message: "Product updated successfully" });
    }
  );
};
