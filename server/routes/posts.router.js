const express = require("express");
const router = express.Router();
const {
  getPosts,
  searchPostsByTitle,
} = require("../controllers/posts.controller");

// 7. Buscar posts por texto parcial (LIKE)
router.get("/posts/search", searchPostsByTitle);

// Obtener todos los posts
router.get("/posts", getPosts);

module.exports = router;

