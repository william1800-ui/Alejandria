let btnInicio;
let btnCatalogo;
let btnBiblioteca;
let btnPerfil;
let btnContacto;

function obtenerSesionActiva() {
    try {
        const raw = sessionStorage.getItem("sesionActiva");
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const sesion = obtenerSesionActiva();
    const tipoInicio = sesion?.rol || sessionStorage.getItem("sesionType");

    btnInicio = document.getElementById("btnInicio");
    btnCatalogo = document.getElementById("btnCatalogo");
    btnBiblioteca = document.getElementById("btnBiblioteca");
    btnPerfil = document.getElementById("btnPerfil");
    btnContacto = document.getElementById("btnContacto");

    if (tipoInicio === "Administrador") {
        procesosAdmin(sesion);
    } else if (tipoInicio === "Cliente") {
        procesosCliente(sesion);
    } else {
        procesosInvitado();
    }
});

function verificarAcceso(rolRequerido) {
    const sesion = obtenerSesionActiva();
    const rolActual = sesion?.rol || sessionStorage.getItem("sesionType");
    if (rolActual !== rolRequerido) {
        window.location.href = "../index.html";
    }
}

function procesosInvitado() {
    if (btnInicio) btnInicio.href = "../index.html";
    if (btnCatalogo) btnCatalogo.href = "catalogo.html";
    if (btnContacto) btnContacto.href = "contacto.html";

    if (btnBiblioteca) {
        btnBiblioteca.removeAttribute("href");
        btnBiblioteca.className = "btn btn-outline-secondary";
        btnBiblioteca.onclick = mensajeLog;
        btnBiblioteca.innerHTML = `<i class="bi bi-lock"></i> Mi biblioteca`;
    }

    if (btnPerfil) {
        btnPerfil.removeAttribute("href");
        btnPerfil.className = "btn btn-outline-secondary";
        btnPerfil.onclick = mensajeLog;
        btnPerfil.innerHTML = `<i class="bi bi-lock"></i> Perfil`;
    }

    const tituloP = document.getElementById("tituloP");
    if (tituloP && !tituloP.textContent.includes("- invitado")) {
        tituloP.textContent += " - invitado";
    }
}

function renderizarNavSesion(sesion, rolTexto) {
    const navUserSection = document.getElementById("nav-user-section");
    if (!navUserSection) return;

    const etiqueta = sesion?.user ? `${sesion.user} (${rolTexto})` : rolTexto;

    navUserSection.innerHTML = `
        <span class="badge bg-light text-dark">${etiqueta}</span>
        <button type="button" class="btn btn-outline-danger btn-sm" onclick="cerrarSesion()">
            Cerrar sesión
        </button>
    `;
}

function procesosCliente(sesion) {
    if (btnInicio) btnInicio.href = "cliente.html";
    if (btnCatalogo) btnCatalogo.href = "catalogo.html";
    if (btnBiblioteca) btnBiblioteca.href = "misLibros.html";
    if (btnPerfil) btnPerfil.href = "perfil.html";
    if (btnContacto) btnContacto.href = "contacto.html";

    renderizarNavSesion(sesion, "Cliente");

    const tituloP = document.getElementById("tituloP");
    if (tituloP && !tituloP.textContent.includes("- cliente")) {
        tituloP.textContent += " - cliente";
    }
}

function procesosAdmin(sesion) {
    if (btnInicio) btnInicio.href = "admin.html";
    if (btnCatalogo) btnCatalogo.href = "catalogo.html";
    if (btnBiblioteca) btnBiblioteca.href = "misLibros.html";
    if (btnPerfil) btnPerfil.href = "perfil.html";
    if (btnContacto) btnContacto.href = "contacto.html";

    const nav = document.getElementById("nav");
    if (nav) {
        nav.classList.remove("bg-dark");
        nav.style.backgroundColor = "#58349A";
    }

    renderizarNavSesion(sesion, "Administrador");

    const tituloP = document.getElementById("tituloP");
    if (tituloP && !tituloP.textContent.includes("- administrador")) {
        tituloP.textContent += " - administrador";
    }
}

function cerrarSesion() {
    sessionStorage.removeItem("sesionActiva");
    sessionStorage.removeItem("sesionType");
    const enSubcarpeta = window.location.pathname.includes("/html/");
    window.location.href = enSubcarpeta ? "../index.html" : "./index.html";
}

function Ingresar() {
    const enSubcarpeta = window.location.pathname.includes("/html/");
    window.location.href = enSubcarpeta ? "login.html" : "./html/login.html";
}

function mensajeLog() {
    alert("Debes iniciar sesión");
}
