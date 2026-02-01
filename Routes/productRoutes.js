const r = require("express").Router();
const c = require("../Controller/productController");
const { protect } = require("../utils/authMiddleware");

r.post("/", protect(["admin"]), c.add);
r.get("/", c.view);
r.delete("/:id", protect(["admin"]), c.remove);

r.put("/:id", protect(["admin"]), c.update);


module.exports = r;
