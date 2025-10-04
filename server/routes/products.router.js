const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductsByPrice,
  getProductsByMultipleConditionsHandler,
  getProductsPaginated,
  getProductsByUser,
} = require("../controllers/products.controller");

// 1. Obtener todos los productos
router.get("/products", getProducts);

// 2. Filtrar productos por precio menor a 50
router.get("/products/price-filter", getProductsByPrice);

// 6. Filtrar por múltiples condiciones (precio > 30 y categoría Electronics)
router.get("/products/multiple-conditions", getProductsByMultipleConditionsHandler);

// 8. Paginación con limit y offset
router.get("/products/paginated", getProductsPaginated);

// 9. Traer productos por user_id
router.get("/products/user/:userId", getProductsByUser);

module.exports = router;
