const express = require("express");
const router = express.Router();
const {
  getOrders,
  getOrdersOrdered,
} = require("../controllers/orders.controller");

// 4. Obtener órdenes ordenadas por created_at descendente
router.get("/orders/ordered", getOrdersOrdered);

// Obtener todas las órdenes
router.get("/orders", getOrders);

module.exports = router;

