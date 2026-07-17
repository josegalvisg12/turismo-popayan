// Botón para volver arriba
document.addEventListener("DOMContentLoaded", () => {
  // Crear el botón dinámicamente
  const btnTop = document.createElement("button");
  btnTop.innerText = "⬆ Volver arriba";
  btnTop.id = "btnTop";
  btnTop.style.position = "fixed";
  btnTop.style.bottom = "20px";
  btnTop.style.right = "20px";
  btnTop.style.padding = "10px 15px";
  btnTop.style.backgroundColor = "#800000";
  btnTop.style.color = "#fff";
  btnTop.style.border = "none";
  btnTop.style.borderRadius = "5px";
  btnTop.style.cursor = "pointer";
  btnTop.style.display = "none"; // oculto al inicio
  document.body.appendChild(btnTop);

  // Mostrar el botón cuando se baja en la página
  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      btnTop.style.display = "block";
    } else {
      btnTop.style.display = "none";
    }
  });

  // Acción al hacer clic: volver arriba
  btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
