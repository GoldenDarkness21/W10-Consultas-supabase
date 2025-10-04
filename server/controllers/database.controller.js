const supabaseCli = require("../services/supabase.service");

// Crear tablas necesarias para el ejercicio
const createTables = async (req, res) => {
  try {
    const tables = [
      {
        name: "products",
        sql: `
          CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,
            name TEXT NOT NULL,
            price DECIMAL(10,2) NOT NULL,
            category TEXT,
            user_id INTEGER REFERENCES users(id),
            created_at TIMESTAMP DEFAULT NOW()
          );
        `
      },
      {
        name: "posts",
        sql: `
          CREATE TABLE IF NOT EXISTS posts (
            id SERIAL PRIMARY KEY,
            title TEXT NOT NULL,
            content TEXT,
            created_at TIMESTAMP DEFAULT NOW()
          );
        `
      },
      {
        name: "orders",
        sql: `
          CREATE TABLE IF NOT EXISTS orders (
            id SERIAL PRIMARY KEY,
            user_id INTEGER REFERENCES users(id),
            total DECIMAL(10,2) NOT NULL,
            created_at TIMESTAMP DEFAULT NOW()
          );
        `
      }
    ];

    const results = [];
    
    for (const table of tables) {
      try {
        const { data, error } = await supabaseCli.rpc('exec_sql', { 
          sql_query: table.sql 
        });
        
        if (error) {
          results.push({ table: table.name, status: 'error', message: error.message });
        } else {
          results.push({ table: table.name, status: 'success', message: 'Tabla creada/verificada' });
        }
      } catch (err) {
        results.push({ table: table.name, status: 'error', message: err.message });
      }
    }

    res.json({
      message: "Proceso de creación de tablas completado",
      results: results
    });

  } catch (error) {
    res.status(500).json({ 
      error: "Error al crear las tablas", 
      details: error.message 
    });
  }
};

// Insertar datos de prueba
const insertSampleData = async (req, res) => {
  try {
    const sampleData = {
      products: [
        { name: "Laptop", price: 999.99, category: "Electronics", user_id: 1 },
        { name: "Mouse", price: 29.99, category: "Electronics", user_id: 1 },
        { name: "Keyboard", price: 79.99, category: "Electronics", user_id: 2 },
        { name: "Monitor", price: 299.99, category: "Electronics", user_id: 2 },
        { name: "Book", price: 19.99, category: "Books", user_id: 1 },
        { name: "Pen", price: 2.99, category: "Office", user_id: 3 },
        { name: "Phone", price: 699.99, category: "Electronics", user_id: 1 },
        { name: "Tablet", price: 499.99, category: "Electronics", user_id: 2 }
      ],
      posts: [
        { title: "Tutorial de JavaScript", content: "Aprende JavaScript desde cero" },
        { title: "Guía de React", content: "Introducción a React para principiantes" },
        { title: "Tutorial de Node.js", content: "Desarrollo backend con Node.js" },
        { title: "Base de Datos SQL", content: "Fundamentos de bases de datos" },
        { title: "API REST", content: "Cómo crear APIs RESTful" }
      ],
      orders: [
        { user_id: 1, total: 1029.98 },
        { user_id: 2, total: 379.98 },
        { user_id: 1, total: 699.99 },
        { user_id: 3, total: 2.99 }
      ]
    };

    const results = [];

    // Insertar productos
    for (const product of sampleData.products) {
      const { data, error } = await supabaseCli.from("products").insert([product]);
      if (error) {
        results.push({ table: "products", status: "error", message: error.message });
      } else {
        results.push({ table: "products", status: "success", message: `Producto insertado: ${product.name}` });
      }
    }

    // Insertar posts
    for (const post of sampleData.posts) {
      const { data, error } = await supabaseCli.from("posts").insert([post]);
      if (error) {
        results.push({ table: "posts", status: "error", message: error.message });
      } else {
        results.push({ table: "posts", status: "success", message: `Post insertado: ${post.title}` });
      }
    }

    // Insertar órdenes
    for (const order of sampleData.orders) {
      const { data, error } = await supabaseCli.from("orders").insert([order]);
      if (error) {
        results.push({ table: "orders", status: "error", message: error.message });
      } else {
        results.push({ table: "orders", status: "success", message: `Orden insertada: $${order.total}` });
      }
    }

    res.json({
      message: "Datos de prueba insertados",
      results: results
    });

  } catch (error) {
    res.status(500).json({ 
      error: "Error al insertar datos de prueba", 
      details: error.message 
    });
  }
};

module.exports = {
  createTables,
  insertSampleData,
};
