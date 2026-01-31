const r = require("express").Router();
const { protect } = require("../utils/authMiddleware");
const c = require("../Controller/cartController");

r.post("/", protect(["user"]), c.addToCart);
module.exports = r;
