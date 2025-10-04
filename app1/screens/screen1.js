import { makeRequest, navigateTo } from "../app.js";

export default function renderScreen1() {
  const app = document.getElementById("app");
  app.innerHTML = `
      <div id="screen1">
        <h2>Panel Principal</h2>
        <p>Bienvenido al sistema de consultas SQL</p>
        <div class="button-group">
          <button id="sql-queries-btn">Consultas SQL</button>
          <button id="get-btn">Get Users</button>
          <button id="change-screen-btn">Change Screen App 2</button>
        </div>
    </div>
      `;

  document.getElementById("sql-queries-btn").addEventListener("click", () => {
    navigateTo("/sql-queries");
  });
  
  document.getElementById("get-btn").addEventListener("click", getUsers);
  document
    .getElementById("change-screen-btn")
    .addEventListener("click", sendEventChangeScreen);

  async function getUsers() {
    const response = await makeRequest("/users", "GET");
    console.log("response", response);
    alert(`Usuarios obtenidos: ${JSON.stringify(response)}`);
  }

  async function sendEventChangeScreen() {
    const changeEventResponse = await makeRequest("/change-screen", "POST");
    console.log("changeEventResponse", changeEventResponse);
    alert("Evento de cambio de pantalla enviado a App 2");
  }
}
