const supabaseCli = require("../services/supabase.service");

// 4. Obtener órdenes ordenadas por created_at descendente
const getOrdersOrderedByDate = async () => {
  const { data, error } = await supabaseCli
    .from("orders")
    .select()
    .order("created_at", { ascending: false });
  
  if (error) {
    console.error(error);
    return error;
  }
  return data;
};

// Obtener todas las órdenes
const getAllOrders = async () => {
  const { data, error } = await supabaseCli.from("orders").select();
  if (error) {
    console.error(error);
    return error;
  }
  return data;
};

module.exports = {
  getAllOrders,
  getOrdersOrderedByDate,
};

