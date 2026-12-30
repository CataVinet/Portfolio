// Diálogos (menú, visor y modales). <dialog> retiene el foco, cierra con Escape y lo devuelve al control que lo abrió.
function abrir(dialogo, control) {
  dialogo.showModal();
  control.setAttribute("aria-expanded", "true");
  dialogo.addEventListener("close", () => control.setAttribute("aria-expanded", "false"), { once: true });
}
for (const boton of document.querySelectorAll("dialog [data-cerrar]")) {
  boton.addEventListener("click", () => boton.closest("dialog").close());
}

// Menú en pantallas pequeñas
const menu = document.getElementById("menu");
const botonMenu = document.querySelector(".nav__boton");
botonMenu.addEventListener("click", () => abrir(menu, botonMenu));
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) menu.close();
});
// Si la ventana se agranda, el menú de escritorio reemplaza al diálogo
matchMedia("(min-width: 641px)").addEventListener("change", (e) => e.matches && menu.close());

// Modales: también se cierran al pulsar fuera
for (const control of document.querySelectorAll("[data-modal]")) {
  const modal = document.getElementById(control.dataset.modal);
  control.addEventListener("click", () => abrir(modal, control));
  modal.addEventListener("click", (e) => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
}

// Visor: las cuatro pantallas juntas en desktop; de a una, con anterior y siguiente, en tablet y mobile
for (const control of document.querySelectorAll("[data-visor]")) {
  const visor = document.getElementById(control.dataset.visor);
  const deAUna = matchMedia("(max-width: 1023px)");
  const pantallas = [...visor.querySelectorAll("figure")];
  const estado = visor.querySelector(".visor__actual");
  const pasos = [...visor.querySelectorAll("[data-paso]")];
  let actual = 0;

  const mostrar = (i) => {
    actual = i;
    pantallas.forEach((p, n) => p.classList.toggle("actual", n === i));
    estado.innerHTML = `<b>${pantallas[i].dataset.fecha}</b> ${i + 1} de ${pantallas.length}`;
    for (const paso of pasos) {
      const destino = pantallas[i + Number(paso.dataset.paso)];
      // Al llegar a un extremo el botón desaparece: el foco pasa al otro para no perderse
      if (!destino && paso === document.activeElement) pasos.find((p) => p !== paso).focus();
      paso.disabled = !destino;
      paso.querySelector("[data-destino]").textContent = destino?.dataset.fecha ?? "";
    }
    visor.querySelector(".visor__pantallas").scrollTop = 0;
  };

  mostrar(0);
  control.addEventListener("click", () => {
    mostrar(0);
    abrir(visor, control);
  });
  for (const paso of pasos) paso.addEventListener("click", () => mostrar(actual + Number(paso.dataset.paso)));
  visor.addEventListener("keydown", (e) => {
    const paso = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!paso || !deAUna.matches || !pantallas[actual + paso]) return;
    e.preventDefault();
    mostrar(actual + paso);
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
