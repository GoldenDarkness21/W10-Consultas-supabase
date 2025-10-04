const {
  getAllUsers,
  createUserInDB,
  updateUserInDb,
  deleteUserInDb,
} = require("../db/users.db");

const supabaseCli = require("../services/supabase.service");

const getUsers = async (req, res) => {
  const users = await getAllUsers();
  res.send(users);
};

// 3. Seleccionar campos específicos (username y email)
const getUsersSpecificFields = async (req, res) => {
  const { data, error } = await supabaseCli
    .from("users")
    .select("username, email");
  
  if (error) {
    console.error(error);
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
};

const createUser = async (req, res) => {
  const { name } = req.body;
  const response = await createUserInDB({ name });
  res.send(response);
};

const updateUser = async (req, res) => {
  const { name } = req.body;
  const { id: userId } = req.params;
  const response = await updateUserInDb({ name }, userId);
  res.send(response);
};

const deleteUser = async (req, res) => {
  const { id: userId } = req.params;
  const response = await deleteUserInDb(userId);
  res.send(response);
};

module.exports = {
  getUsers,
  getUsersSpecificFields,
  createUser,
  updateUser,
  deleteUser,
};
