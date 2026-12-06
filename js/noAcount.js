document.addEventListener("DOMContentLoaded", () => {
    if (!sessionStorage.getItem("sesionType")) {
        sessionStorage.setItem("sesionType", "Invitado");
    }
});

function mensajeLog() {
    alert("Debes iniciar sesión");
}

function Ingresar() {
    const enSubcarpeta = window.location.pathname.includes("/html/");
    window.location.href = enSubcarpeta ? "login.html" : "./html/login.html";
}
