// Espera que cargue toda la página
document.addEventListener("DOMContentLoaded", function() {

  const boton = document.getElementById("btnModalidad");
  const preferencia = document.getElementById("preferencia");
  const resultado = document.getElementById("resultado");

  boton.addEventListener("click", function() {

    const opcion = preferencia.value;

    if (opcion === "presencial") {
      resultado.innerHTML = `
        <div class="alert alert-success">
          Te recomendamos la modalidad <strong>Presencial</strong>, porque prefieres asistir al campus y aprender con contacto directo.
        </div>
      `;
    } else if (opcion === "semi") {
      resultado.innerHTML = `
        <div class="alert alert-info">
          Te recomendamos la modalidad <strong>Semipresencial</strong>, porque deseas combinar clases presenciales y virtuales.
        </div>
      `;
    } else if (opcion === "distancia") {
      resultado.innerHTML = `
        <div class="alert alert-warning">
          Te recomendamos la modalidad <strong>A distancia</strong>, porque prefieres estudiar desde casa o desde cualquier lugar.
        </div>
      `;
    } else {
      resultado.innerHTML = `
        <div class="alert alert-danger">
          Por favor, selecciona una opción para mostrar una recomendación.
        </div>
      `;
    }

  });

});