const btn = document.getElementById("darkModeBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Guardar preferencia
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("modoOscuro", isDark ? "true" : "false");
});

document.addEventListener("DOMContentLoaded", () => {
    const modo = localStorage.getItem("modoOscuro");

    if (modo === "true") {
        document.body.classList.add("dark");
    }
});
