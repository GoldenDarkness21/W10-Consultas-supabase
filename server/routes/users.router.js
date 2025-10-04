const express = require("express");
const {
  createUser,
  getUsers,
  getUsersSpecificFields,
  updateUser,
  deleteUser,
} = require("../controllers/users.controller");
const router = express.Router();

router.get("/users", getUsers);

// 3. Seleccionar campos específicos (username y email)
router.get("/users/specific-fields", getUsersSpecificFields);

router.post("/users", createUser);

router.patch("/users/:id", updateUser);

router.delete("/users/:id", deleteUser);

module.exports = router;
