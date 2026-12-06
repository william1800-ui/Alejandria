function ajustarNavegacion() {
    const tipoInicio = sessionStorage.getItem("sesionType") || "Invitado";
    const sesionActiva = sessionStorage.getItem("sesionActiva");
    const enlaceInicio = document.getElementById("enlace-inicio");
    const navUser = document.getElementById("nav-user-section");

    if (enlaceInicio) {
        if (tipoInicio === "Administrador") enlaceInicio.href = "../admin.html";
        else if (tipoInicio === "Cliente") enlaceInicio.href = "../cliente.html";
        else enlaceInicio.href = "../../index.html";
    }

    if (navUser && (tipoInicio === "Administrador" || tipoInicio === "Cliente")) {
        const nombre = sesionActiva || tipoInicio;
        navUser.innerHTML = `
            <span class="text-white small me-2">${nombre}</span>
            <button type="button" class="btn btn-outline-danger btn-sm" id="btn-salir">Cerrar sesión</button>
        `;
        document.getElementById("btn-salir")?.addEventListener("click", () => {
            sessionStorage.removeItem("sesionActiva");
            sessionStorage.removeItem("sesionType");
            window.location.href = "../../index.html";
        });
    }
}
