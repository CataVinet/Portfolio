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
// Al salir del menú con el teclado se cierra, para que no tape el elemento enfocado
document.querySelector(".nav").addEventListener("focusout", (e) => {
  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) abrirMenu(false);
});

// Sección activa en la Home: la última que cruzó el 40 % superior de la ventana.
// Las secciones sin enlace propio (Mi enfoque, Compartir) mantienen activa la anterior.
const secciones = [...menu.querySelectorAll("a")]
  .map((enlace) => ({ enlace, seccion: document.getElementById(enlace.hash.slice(1)) }))
  .filter(({ seccion }) => seccion);

if (secciones.length) {
  const marcar = () => {
    const alFinal = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const activa = alFinal
      ? secciones.at(-1)
      : secciones.findLast(({ seccion }) => seccion.getBoundingClientRect().top <= innerHeight * 0.4) ?? secciones[0];
    for (const s of secciones) {
      if (s === activa) s.enlace.setAttribute("aria-current", "location");
      else s.enlace.removeAttribute("aria-current");
    }
  };
  let pendiente = false;
  const programar = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      pendiente = false;
      marcar();
    });
  };
  addEventListener("scroll", programar, { passive: true });
  addEventListener("resize", programar);
  marcar();
}

// Visor de imágenes. <dialog> retiene el foco, cierra con Escape y lo devuelve al botón que lo abrió.
for (const abrir of document.querySelectorAll("[data-visor]")) {
  const visor = document.getElementById(abrir.dataset.visor);
  const pantallas = visor.querySelector(".visor__pantallas");
  const fechas = [...visor.querySelectorAll(".visor__fechas button")];
  const actual = () => Math.round(pantallas.scrollLeft / pantallas.clientWidth);
  const mostrar = (i, behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth") =>
    pantallas.scrollTo({ left: Math.max(0, Math.min(i, fechas.length - 1)) * pantallas.clientWidth, top: 0, behavior });

  abrir.addEventListener("click", () => {
    visor.showModal();
    visor.querySelector("h2").focus();
    mostrar(0, "auto");
  });
  visor.querySelector("[data-cerrar]").addEventListener("click", () => visor.close());
  fechas.forEach((fecha, i) => fecha.addEventListener("click", () => mostrar(i)));
  pantallas.addEventListener("scroll", () => {
    const i = actual();
    fechas.forEach((fecha, n) => (n === i ? fecha.setAttribute("aria-current", "true") : fecha.removeAttribute("aria-current")));
  }, { passive: true });
  // Con una pantalla a la vez, las flechas laterales pasan a la anterior o la siguiente
  visor.addEventListener("keydown", (e) => {
    const paso = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!paso || pantallas.scrollWidth <= pantallas.clientWidth + 1) return;
    e.preventDefault();
    mostrar(actual() + paso);
  });
}

// Copiar el correo y confirmarlo en una región que leen los lectores de pantalla
async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Sin permiso o sin HTTPS: método anterior, que devuelve el foco al terminar
    const foco = document.activeElement;
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(campo);
    campo.select();
    const listo = document.execCommand("copy");
    campo.remove();
    foco?.focus({ preventScroll: true });
    return listo;
  }
}

const botonCopiar = document.querySelector("[data-copiar]");
if (botonCopiar) {
  const estado = botonCopiar.parentElement.querySelector("[role=status]");
  let limpiar;
  botonCopiar.addEventListener("click", async () => {
    clearTimeout(limpiar);
    estado.textContent = "";
    const listo = await copiar(botonCopiar.dataset.copiar);
    // El cambio diferido hace que se anuncie también al copiar por segunda vez
    setTimeout(() => {
      estado.textContent = listo ? "Correo copiado" : "No se pudo copiar";
      limpiar = setTimeout(() => (estado.textContent = ""), 5000);
    }, 50);
  });
}

// Año del copyright, aunque el sitio no se vuelva a compilar
document.querySelector("[data-anio]").textContent = new Date().getFullYear();
