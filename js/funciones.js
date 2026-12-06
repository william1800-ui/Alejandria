document.addEventListener("DOMContentLoaded", () => {
    const tipoInicio = sessionStorage.getItem("sesionType") || "Invitado";
    const sesionActiva = sessionStorage.getItem("sesionActiva");

    const btnInicio = document.getElementById("btnInicio");
    const btnCatalogo = document.getElementById("btnCatalogo");
    const btnBiblioteca = document.getElementById("btnBiblioteca");
    const btnPerfil = document.getElementById("btnPerfil");
    const btnContacto = document.getElementById("btnContacto");
    const navUser = document.getElementById("nav-user-section");

    // Si estamos en una página sin esos IDs (ej. admin.html o cliente.html), solo ajustamos cerrar sesión
    if (!btnInicio || !btnCatalogo) return;

    if (tipoInicio === "Administrador") {
        procesosAdmin({ btnInicio, btnCatalogo, btnBiblioteca, btnPerfil, btnContacto });
    } else if (tipoInicio === "Cliente") {
        procesosCliente({ btnInicio, btnCatalogo, btnBiblioteca, btnPerfil, btnContacto });
    } else {
        procesosInvitado({ btnInicio, btnCatalogo, btnBiblioteca, btnPerfil, btnContacto });
    }

    // Actualizar botón derecho del navbar si hay sesión iniciada
    if (navUser && (tipoInicio === "Administrador" || tipoInicio === "Cliente")) {
        const nombre = sesionActiva || tipoInicio;
        navUser.innerHTML = `
            <span class="text-white small me-2">${nombre}</span>
            <button type="button" class="btn btn-outline-danger btn-sm" onclick="cerrarSesion()">Cerrar sesión</button>
        `;
    }
});

function procesosInvitado({ btnInicio, btnCatalogo, btnBiblioteca, btnPerfil, btnContacto }) {
    btnInicio.href = "../../index.html";
    btnCatalogo.href = "./catalogo.html";

    btnBiblioteca.href = "#";
    btnBiblioteca.className = "btn btn-outline-secondary btn-sm";
    btnBiblioteca.innerHTML = `<i class="bi bi-lock"></i> Mi biblioteca`;
    btnBiblioteca.onclick = (e) => {
        e.preventDefault();
        mensajeLog();
    };

    btnPerfil.href = "#";
    btnPerfil.className = "btn btn-outline-secondary btn-sm";
    btnPerfil.innerHTML = `<i class="bi bi-lock"></i> Perfil`;
    btnPerfil.onclick = (e) => {
        e.preventDefault();
        mensajeLog();
    };

    btnContacto.href = "./contacto.html";
}

function procesosCliente({ btnInicio, btnCatalogo, btnBiblioteca, btnPerfil, btnContacto }) {
    btnInicio.href = "../cliente.html";
    btnCatalogo.href = "./catalogo.html";
    btnBiblioteca.href = "./misLibros.html";
    btnPerfil.href = "./perfil.html";
    btnContacto.href = "./contacto.html";
}

function procesosAdmin({ btnInicio, btnCatalogo, btnBiblioteca, btnPerfil, btnContacto }) {
    btnInicio.href = "../admin.html";
    btnCatalogo.href = "./catalogo.html";
    btnBiblioteca.href = "./misLibros.html";
    btnPerfil.href = "./perfil.html";
    btnContacto.href = "./contacto.html";
}

function cerrarSesion() {
    sessionStorage.removeItem("sesionActiva");
    sessionStorage.removeItem("sesionType");

    // Funciona tanto desde html/admin.html como desde html/subPestañas/*.html
    const enSubpestana = window.location.pathname.includes("subPesta");
    window.location.href = enSubpestana ? "../../index.html" : "../index.html";
}

function mensajeLog() {
    alert("Debes iniciar sesión");
}
