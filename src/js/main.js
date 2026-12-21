// Menú en pantallas pequeñas
const boton = document.querySelector(".nav__boton");
const menu = document.getElementById("menu");

function abrirMenu(abierto) {
  boton.setAttribute("aria-expanded", String(abierto));
  boton.querySelector("span").textContent = abierto ? "Cerrar" : "Menú";
  menu.classList.toggle("abierto", abierto);
}

boton.addEventListener("click", () => abrirMenu(boton.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) abrirMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("abierto")) {
    abrirMenu(false);
    boton.focus();
  }
});

// Año del copyright, aunque el sitio no se vuelva a compilar
document.querySelector("[data-anio]").textContent = new Date().getFullYear();
