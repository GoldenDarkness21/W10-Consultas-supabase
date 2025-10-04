const {
  getAllProducts,
  getProductsByPriceLessThan,
  getProductsByMultipleConditions,
  getProductsWithPagination,
  getProductsByUserId,
} = require("../db/products.db");

// 1. Obtener todos los productos
const getProducts = async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Filtrar productos por precio menor a 50
const getProductsByPrice = async (req, res) => {
  try {
    const { price } = req.query;
    const maxPrice = price || 50;
    const products = await getProductsByPriceLessThan(maxPrice);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 6. Filtrar por múltiples condiciones (precio > 30 y categoría Electronics)
const getProductsByMultipleConditionsHandler = async (req, res) => {
  try {
    const { minPrice = 30, category = "Electronics" } = req.query;
    const products = await getProductsByMultipleConditions(minPrice, category);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 8. Paginación con limit y offset
const getProductsPaginated = async (req, res) => {
  try {
    const { limit = 10, offset = 0 } = req.query;
    const products = await getProductsWithPagination(parseInt(limit), parseInt(offset));
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 9. Traer productos por user_id
const getProductsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const products = await getProductsByUserId(userId);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getProducts,
  getProductsByPrice,
  getProductsByMultipleConditionsHandler,
  getProductsPaginated,
  getProductsByUser,
};
