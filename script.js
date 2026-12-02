// Cuando tengas los enlaces de las dos ramas o páginas web, pégalos aquí:
const PORTAFOLIOS = {
  erick: "",      // Ejemplo: "https://erickrompeviejas5-tech.github.io/portafolio-erick/"
  companero: ""   // Ejemplo: "https://erickrompeviejas5-tech.github.io/portafolio-companero/"
};

const toast = document.getElementById("toast");
let toastTimer;

function mostrarAviso(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

// Asignar enlaces dinámicamente o mostrar aviso si aún no están configurados
document.querySelectorAll("[data-link]").forEach((boton) => {
  const clave = boton.getAttribute("data-link");
  const url = PORTAFOLIOS[clave];

  if (url && url.trim() !== "") {
    boton.setAttribute("href", url);
  } else {
    boton.addEventListener("click", (e) => {
      e.preventDefault();
      mostrarAviso("Este enlace aún no está asignado. Configúralo en script.js cuando crees la rama.");
    });
  }
});

// Efecto sutil de inclinación en las tarjetas con el cursor
document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});