const supabaseCli = require("../services/supabase.service");

// 7. Buscar posts por texto parcial (LIKE)
const getPostsByTitle = async (searchTerm) => {
  const { data, error } = await supabaseCli
    .from("posts")
    .select()
    .ilike("title", `%${searchTerm}%`);
  
  if (error) {
    console.error(error);
    return error;
  }
  return data;
};

// Obtener todos los posts
const getAllPosts = async () => {
  const { data, error } = await supabaseCli.from("posts").select();
  if (error) {
    console.error(error);
    return error;
  }
  return data;
};

module.exports = {
  getAllPosts,
  getPostsByTitle,
};

