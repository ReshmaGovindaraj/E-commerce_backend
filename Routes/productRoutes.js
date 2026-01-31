const r = require("express").Router();
const c = require("../Controller/productController");
const { protect } = require("../utils/authMiddleware");

r.post("/", protect(["admin"]), c.add);
r.get("/", c.view);
r.delete("/:id", protect(["admin"]), c.remove);

module.exports = r;
