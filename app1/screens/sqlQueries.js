import { makeRequest, navigateTo } from "../app.js";

export default function renderSqlQueries() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div id="sql-queries-container">
      <header class="header">
        <h1>Laboratorio</h1>
        <p>Prueba todas las consultas implementadas</p>
      </header>

      <div class="results-section">
        <h3>Resultados</h3>
        <div id="results-display" class="results-display">
          <p class="placeholder">Los resultados aparecerán aquí...</p>
        </div>
      </div>

      <div class="queries-grid">
        <div class="query-card">
          <h3>1. Todos los Productos</h3>
          <p>Obtener todos los registros de la tabla products</p>
          <button class="query-btn" id="get-all-products">Obtener Productos</button>
        </div>

        <div class="query-card">
          <h3>2. Productos por Precio</h3>
          <p>Filtrar productos con precio menor a 50</p>
          <div class="input-group">
            <input type="number" id="max-price" placeholder="Precio máximo" value="50">
            <button class="query-btn" id="filter-by-price">Filtrar por Precio</button>
          </div>
        </div>

        <div class="query-card">
          <h3>3. Campos Específicos</h3>
          <p>Obtener solo username y email de usuarios</p>
          <button class="query-btn" id="get-specific-fields">Campos Usuarios</button>
        </div>

        <div class="query-card">
          <h3>4. Órdenes Ordenadas</h3>
          <p>Órdenes ordenadas por fecha descendente</p>
          <button class="query-btn" id="get-ordered-orders">Órdenes Ordenadas</button>
        </div>

        <div class="query-card">
          <h3>6. Múltiples Condiciones</h3>
          <p>Productos con precio > 30 y categoría Electronics</p>
          <div class="input-group">
            <input type="number" id="min-price" placeholder="Precio mínimo" value="30">
            <input type="text" id="category" placeholder="Categoría" value="Electronics">
            <button class="query-btn" id="multiple-conditions">Múltiples Condiciones</button>
          </div>
        </div>

        <div class="query-card">
          <h3>7. Búsqueda de Posts</h3>
          <p>Buscar posts que contengan texto específico</p>
          <div class="input-group">
            <input type="text" id="search-term" placeholder="Término de búsqueda" value="tutorial">
            <button class="query-btn" id="search-posts">Buscar Posts</button>
          </div>
        </div>

        <div class="query-card">
          <h3>8. Paginación</h3>
          <p>Productos con paginación</p>
          <div class="input-group">
            <input type="number" id="limit" placeholder="Límite" value="10">
            <input type="number" id="offset" placeholder="Offset" value="0">
            <button class="query-btn" id="paginated-products">Productos Paginados</button>
          </div>
        </div>

        <div class="query-card">
          <h3>9. Productos por Usuario</h3>
          <p>Productos asociados a un usuario específico</p>
          <div class="input-group">
            <input type="number" id="user-id" placeholder="ID del usuario" value="1">
            <button class="query-btn" id="products-by-user">Productos por Usuario</button>
          </div>
        </div>

      </div>

    </div>
  `;

  setupEventListeners();
}

function setupEventListeners() {
  document.getElementById("get-all-products").addEventListener("click", async () => {
    await executeQuery("GET", "/products", "Obteniendo todos los productos...");
  });

  document.getElementById("filter-by-price").addEventListener("click", async () => {
    const maxPrice = document.getElementById("max-price").value || 50;
    await executeQuery("GET", `/products/price-filter?price=${maxPrice}`, 
      `Filtrando productos con precio menor a ${maxPrice}...`);
  });

  document.getElementById("get-specific-fields").addEventListener("click", async () => {
    await executeQuery("GET", "/users/specific-fields", "Obteniendo campos específicos de usuarios...");
  });

  document.getElementById("get-ordered-orders").addEventListener("click", async () => {
    await executeQuery("GET", "/orders/ordered", "Obteniendo órdenes ordenadas por fecha...");
  });

  document.getElementById("multiple-conditions").addEventListener("click", async () => {
    const minPrice = document.getElementById("min-price").value || 30;
    const category = document.getElementById("category").value || "Electronics";
    await executeQuery("GET", `/products/multiple-conditions?minPrice=${minPrice}&category=${category}`, 
      `Filtrando productos con precio > ${minPrice} y categoría "${category}"...`);
  });

  document.getElementById("search-posts").addEventListener("click", async () => {
    const searchTerm = document.getElementById("search-term").value || "tutorial";
    if (!searchTerm.trim()) {
      showError("Por favor ingresa un término de búsqueda");
      return;
    }
    await executeQuery("GET", `/posts/search?search=${encodeURIComponent(searchTerm)}`, 
      `Buscando posts que contengan "${searchTerm}"...`);
  });

  document.getElementById("paginated-products").addEventListener("click", async () => {
    const limit = document.getElementById("limit").value || 10;
    const offset = document.getElementById("offset").value || 0;
    await executeQuery("GET", `/products/paginated?limit=${limit}&offset=${offset}`, 
      `Obteniendo productos con paginación (${limit} elementos, offset ${offset})...`);
  });

  document.getElementById("products-by-user").addEventListener("click", async () => {
    const userId = document.getElementById("user-id").value || 1;
    await executeQuery("GET", `/products/user/${userId}`, 
      `Obteniendo productos del usuario ${userId}...`);
  });

  document.getElementById("get-all-users").addEventListener("click", async () => {
    await executeQuery("GET", "/users", "Obteniendo todos los usuarios...");
  });

  document.getElementById("get-all-posts").addEventListener("click", async () => {
    await executeQuery("GET", "/posts", "Obteniendo todos los posts...");
  });
}

async function executeQuery(method, url, loadingMessage) {
  const resultsDisplay = document.getElementById("results-display");
  
  try {
    resultsDisplay.innerHTML = `
      <div class="loading">
        <div class="spinner"></div>
        <p>${loadingMessage}</p>
      </div>
    `;

    const response = await makeRequest(url, method);
    displayResults(response, url, method);
    
  } catch (error) {
    showError(`Error en la consulta: ${error.message}`);
  }
}

function displayResults(data, url, method) {
  const resultsDisplay = document.getElementById("results-display");
  
  let html = `
    <div class="result-header">
      <h4>Consulta Ejecutada</h4>
      <p><strong>URL:</strong> ${method} ${url}</p>
      <p><strong>Registros encontrados:</strong> ${Array.isArray(data) ? data.length : 'N/A'}</p>
    </div>
  `;

  if (Array.isArray(data) && data.length === 0) {
    html += `<div class="no-results">No se encontraron registros</div>`;
  } else if (Array.isArray(data)) {
    html += `<div class="results-table">`;
    html += `<table><thead><tr>`;
    
    if (data.length > 0) {
      const firstItem = data[0];
      Object.keys(firstItem).forEach(key => {
        html += `<th>${key}</th>`;
      });
      html += `</tr></thead><tbody>`;
      
      data.forEach((item, index) => {
        html += `<tr>`;
        Object.values(item).forEach(value => {
          html += `<td>${value}</td>`;
        });
        html += `</tr>`;
      });
    }
    
    html += `</tbody></table></div>`;
  } else {
    html += `<div class="single-result">`;
    html += `<pre>${JSON.stringify(data, null, 2)}</pre>`;
    html += `</div>`;
  }

  resultsDisplay.innerHTML = html;
}

function showError(message) {
  const resultsDisplay = document.getElementById("results-display");
  resultsDisplay.innerHTML = `
    <div class="error">
      <h4>Error</h4>
      <p>${message}</p>
    </div>
  `;
}

