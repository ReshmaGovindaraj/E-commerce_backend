const router = require("express").Router();
const controller = require("../Controller/orderController");
const { protect } = require("../utils/authMiddleware");

router.post("/", protect(["user"]), controller.placeOrder);
router.get("/my", protect(["user"]), controller.getMyOrders);
router.get("/all", protect(["admin"]), controller.getAllOrders);

module.exports = router;
