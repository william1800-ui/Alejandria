let btnInicio;
let btnCatalogo;
let btnBiblioteca;
let btnPerfil;
let btnContacto;

const registros = [
    { user: "will", pass: "admin123", rol: "Administrador", url: "admin.html" },
    { user: "dann", pass: "user123", rol: "Cliente", url: "cliente.html" }
];

function obtenerSesionActiva() {
    try {
        const raw = sessionStorage.getItem("sesionActiva");
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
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

    if (tipoInicio === "Invitado" || !tipoInicio) {
        procesosInvitado();
    } else if (tipoInicio === "Administrador") {
        procesosAdmin(sesion);
    } else if (tipoInicio === "Cliente") {
        procesosCliente(sesion);
    }

    const btnIngresar = document.getElementById("btnIngresar");
    if (btnIngresar) {
        btnIngresar.addEventListener("click", (e) => {
            e.preventDefault();

            const inputUser = document.getElementById("username").value.trim();
            const inputPass = document.getElementById("password").value.trim();

            const usuarioAutenticado = registros.find(
                u => u.user === inputUser && u.pass === inputPass
            );

            if (usuarioAutenticado) {
                sessionStorage.setItem("sesionActiva", JSON.stringify(usuarioAutenticado));
                sessionStorage.setItem("sesionType", usuarioAutenticado.rol);
                window.location.href = usuarioAutenticado.url;
            } else {
                document.getElementById("mensaje")?.classList.remove("d-none");
            }
        });
    }
});

function procesosInvitado() {
    if (btnInicio) btnInicio.href = "../index.html";
    if (btnCatalogo) btnCatalogo.href = "catalogo.html";
    if (btnContacto) btnContacto.href = "contacto.html";

    if (btnBiblioteca) {
        btnBiblioteca.outerHTML = `
            <a class="btn btn-outline-secondary" id="btnBiblioteca" onclick="mensajeLog()">
                <i class="bi bi-lock"></i> Mi biblioteca
            </a>`;
    }

    if (btnPerfil) {
        btnPerfil.outerHTML = `
            <a class="btn btn-outline-secondary" id="btnPerfil" onclick="mensajeLog()">
                <i class="bi bi-lock"></i> Perfil
            </a>`;
    }

    const tituloP = document.getElementById("tituloP");
    if (tituloP && !tituloP.textContent.includes("- invitado")) {
        tituloP.textContent += " - invitado";
    }
}

function renderizarNavSesion(sesion, rolTexto) {
    const navUserSection = document.getElementById("nav-user-section");
    if (!navUserSection) return;

    const etiquetaUsuario = sesion?.user ? `${sesion.user} (${rolTexto})` : rolTexto;

    navUserSection.innerHTML = `
        <div class="d-flex align-items-center gap-2">
            <span class="badge bg-light text-dark">${etiquetaUsuario}</span>
            <button type="button" class="btn btn-outline-danger btn-sm" onclick="cerrarSesion()">
                Cerrar sesión
            </button>
        </div>`;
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
    window.location.href = "../index.html";
}

function Ingresar() {
    window.location.href = "html/login.html";
}

function mensajeLog() {
    alert("Debes iniciar sesión");
}
