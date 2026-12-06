const CONTACTOS = [
    {
        nombre: "William",
        rol: "Desarrollo y Frontend",
        correo: "william@alejandria.local",
        telefono: "+52 477 000 0001",
        redes: [
            { nombre: "GitHub", url: "https://github.com" },
            { nombre: "LinkedIn", url: "https://linkedin.com" },
            { nombre: "X", url: "https://x.com" }
        ]
    },
    {
        nombre: "Daniel",
        rol: "Bases de Datos y Arquitectura",
        correo: "daniel@alejandria.local",
        telefono: "+52 477 000 0002",
        redes: [
            { nombre: "GitHub", url: "https://github.com" },
            { nombre: "LinkedIn", url: "https://linkedin.com" },
            { nombre: "Instagram", url: "https://instagram.com" }
        ]
    }
];

function pintarContactos() {
    const cont = document.getElementById("tarjetas-contacto");
    if (!cont) return;

    cont.innerHTML = CONTACTOS.map(persona => {
        const botonesRedes = persona.redes.map(r => `
            <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-sm">
                <i class="bi bi-box-arrow-up-right"></i> ${r.nombre}
            </a>
        `).join("");

        return `
            <div class="col-md-6">
                <div class="card h-100 shadow-sm">
                    <div class="card-body d-flex flex-column">
                        <h2 class="h4 card-title mb-1">${persona.nombre}</h2>
                        <p class="text-muted small mb-3">${persona.rol}</p>

                        <p class="mb-1"><strong>Correo:</strong> <a href="mailto:${persona.correo}">${persona.correo}</a></p>
                        <p class="mb-3"><strong>Teléfono:</strong> <a href="tel:${persona.telefono.replace(/\s+/g, "")}">${persona.telefono}</a></p>

                        <div class="mt-auto">
                            <span class="d-block small text-muted mb-2">Redes sociales</span>
                            <div class="d-flex flex-wrap gap-2">${botonesRedes}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function pintarFormulario() {
    const form = document.getElementById("form-contacto");
    const estado = document.getElementById("estado-envio");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const registro = {
            id: Date.now(),
            para: document.getElementById("para").value,
            de: document.getElementById("de").value.trim(),
            mensaje: document.getElementById("mensaje").value.trim(),
            fecha: new Date().toLocaleString()
        };

        const buzón = JSON.parse(localStorage.getItem("mensajesContacto")) || [];
        buzón.unshift(registro);
        localStorage.setItem("mensajesContacto", JSON.stringify(buzón));

        form.reset();
        if (estado) {
            estado.textContent = `Mensaje enviado a ${registro.para}.`;
            estado.classList.remove("d-none");
        }
    });
}

function ajustarNavegacion() {
    const usuario = localStorage.getItem("usuarioActivo");
    const rol = localStorage.getItem("rolUsuario");
    const enlaceInicio = document.getElementById("enlace-inicio");
    const navUser = document.getElementById("nav-user-section");

    if (enlaceInicio) {
        if (rol === "admin") enlaceInicio.href = "../admin.html";
        else if (usuario) enlaceInicio.href = "../cliente.html";
        else enlaceInicio.href = "../../index.html";
    }

    if (navUser && usuario) {
        navUser.innerHTML = `
            <span class="text-white small">${usuario}</span>
            <button type="button" class="btn btn-outline-danger btn-sm" id="btn-salir">Salir</button>
        `;
        document.getElementById("btn-salir")?.addEventListener("click", () => {
            localStorage.removeItem("usuarioActivo");
            localStorage.removeItem("rolUsuario");
            window.location.href = "../../index.html";
        });
    }
}

pintarContactos();
pintarFormulario();
ajustarNavegacion();
