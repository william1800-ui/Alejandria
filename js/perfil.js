document.addEventListener("DOMContentLoaded", () => {
    let sesion = JSON.parse(sessionStorage.getItem("sesionActiva"));
    let nombre = sesion.user;
    let librosl = sesion.librosl;

    document.getElementById("tituloP").textContent = nombre;
    document.getElementById("cantidadLibros").textContent = librosl;
});