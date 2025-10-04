const supabaseCli = require("../services/supabase.service");

// 1. Obtener todos los registros de la tabla products
const getAllProducts = async () => {
  const { data, error } = await supabaseCli.from("products").select();
  if (error) {
    console.error(error);
    return error;
  }
  return data;
};

// 2. Filtrar productos por precio menor a 50
const getProductsByPriceLessThan = async (price) => {
  const { data, error } = await supabaseCli
    .from("products")
    .select()
    .lt("price", price);
  
  if (error) {
    console.error(error);
    return error;
  }
  return data;
};

// 6. Filtrar por múltiples condiciones (precio > 30 y categoría Electronics)
const getProductsByMultipleConditions = async (minPrice, category) => {
  const { data, error } = await supabaseCli
    .from("products")
    .select()
    .gt("price", minPrice)
    .eq("category", category);
  
  if (error) {
    console.error(error);
    return error;
  }
  return data;
};

// 8. Paginación con limit y offset
const getProductsWithPagination = async (limit, offset = 0) => {
  const { data, error } = await supabaseCli
    .from("products")
    .select()
    .range(offset, offset + limit - 1);
  
  if (error) {
    console.error(error);
    return error;
  }
  return data;
};

// 9. Traer productos por user_id
const getProductsByUserId = async (userId) => {
  const { data, error } = await supabaseCli
    .from("products")
    .select()
    .eq("user_id", userId);
  
  if (error) {
    console.error(error);
    return error;
  }
  return data;
};

module.exports = {
  getAllProducts,
  getProductsByPriceLessThan,
  getProductsByMultipleConditions,
  getProductsWithPagination,
  getProductsByUserId,
};

