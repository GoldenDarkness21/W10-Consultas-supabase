const express = require("express");
const router = express.Router();
const {
  createTables,
  insertSampleData,
} = require("../controllers/database.controller");

// Crear tablas necesarias
router.post("/database/create-tables", createTables);

// Insertar datos de prueba
router.post("/database/sample-data", insertSampleData);

module.exports = router;
