const { getAllOrders, getOrdersOrderedByDate } = require("../db/orders.db");

// 4. Obtener órdenes ordenadas por created_at descendente
const getOrdersOrdered = async (req, res) => {
  try {
    const orders = await getOrdersOrderedByDate();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener todas las órdenes
const getOrders = async (req, res) => {
  try {
    const orders = await getAllOrders();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getOrders,
  getOrdersOrdered,
};

