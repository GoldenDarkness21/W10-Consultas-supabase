const { getAllPosts, getPostsByTitle } = require("../db/posts.db");

// 7. Buscar posts por texto parcial (LIKE)
const searchPostsByTitle = async (req, res) => {
  try {
    const { search } = req.query;
    if (!search) {
      return res.status(400).json({ error: "Parámetro de búsqueda requerido" });
    }
    
    const posts = await getPostsByTitle(search);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener todos los posts
const getPosts = async (req, res) => {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getPosts,
  searchPostsByTitle,
};

