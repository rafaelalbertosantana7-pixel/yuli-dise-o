const tabs = document.querySelectorAll(".tab");
const promptBox = document.getElementById("prompt");
const toast = document.getElementById("toast");

const examples = {
  image: "Una escena espectacular, visualmente impactante, con iluminación cinematográfica y mucho detalle.",
  video: "Un clip vertical de 8 segundos con movimiento de cámara suave, estética cinematográfica y una transición sorprendente.",
  edit: "Transforma esta imagen manteniendo el sujeto principal y cambia el ambiente por uno moderno y creativo.",
  text: "Crea una idea de contenido para redes sociales, con un gancho potente y un tono creativo."
};

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    const type = tab.dataset.type;
    if (!promptBox.value.trim()) promptBox.placeholder = examples[type];
  });
});

function selectType(type) {
  const tab = document.querySelector(`.tab[data-type="${type}"]`);
  if (tab) tab.click();
  document.getElementById("crear").scrollIntoView({behavior:"smooth", block:"center"});
}

function addPrompt(text) {
  const current = promptBox.value.trim();
  promptBox.value = current ? `${current}, ${text}` : text;
  promptBox.focus();
}

function generate() {
  const value = promptBox.value.trim();
  if (!value) {
    showToast("Escribe una idea para empezar a crear.");
    promptBox.focus();
    return;
  }
  const active = document.querySelector(".tab.active");
  const type = active ? active.textContent.trim() : "contenido";
  showToast(`✨ Generando ${type.toLowerCase()}...`);
  setTimeout(() => showToast("Demo lista. Conecta una API de IA para generar contenido real."), 1600);
}

function newProject() {
  promptBox.value = "";
  promptBox.focus();
  showToast("Nuevo proyecto creado.");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("open");
}

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".main-nav a").forEach(a => a.classList.remove("active"));
    link.classList.add("active");
    if (window.innerWidth <= 760) document.querySelector(".sidebar")?.classList.remove("open");
  });
});
