// Edita aquí los datos reales de William y Daniel y sus redes sociales
const INTEGRANTES_CONTACTO = [
    {
        id: "william",
        nombre: "William",
        rol: "Desarrollo Web y Frontend",
        correo: "william.contacto@ejemplo.com",
        telefono: "+52 477 000 0001",
        ubicacion: "León, Guanajuato",
        redes: [
            { nombre: "GitHub", url: "https://github.com/usuario-william", badge: "bg-dark" },
            { nombre: "LinkedIn", url: "https://linkedin.com/in/usuario-william", badge: "bg-primary" },
            { nombre: "X / Twitter", url: "https://x.com/usuario_william", badge: "bg-secondary" }
        ]
    },
    {
        id: "daniel",
        nombre: "Daniel",
        rol: "Datos, Arquitectura y Soporte",
        correo: "daniel.contacto@ejemplo.com",
        telefono: "+52 477 000 0002",
        ubicacion: "León, Guanajuato",
        redes: [
            { nombre: "GitHub", url: "https://github.com/usuario-daniel", badge: "bg-dark" },
            { nombre: "LinkedIn", url: "https://linkedin.com/in/usuario-daniel", badge: "bg-primary" },
            { nombre: "Instagram", url: "https://instagram.com/usuario_daniel", badge: "bg-danger" }
        ]
    }
];

function renderizarTarjetasEquipo() {
    const contenedor = document.getElementById("tarjetas-equipo");
    if (!contenedor) return;

    contenedor.innerHTML = INTEGRANTES_CONTACTO.map(persona => {
        const botonesRedes = persona.redes.map(red => `
            <a href="${red.url}" target="_blank" rel="noopener noreferrer" class="btn ${red.badge} btn-sm">
                ${red.nombre} ↗
            </a>
        `).join("");

        return `
            <div class="col-md-6">
                <div class="card h-100 shadow-sm">
                    <div class="card-body d-flex flex-column">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <div>
                                <h2 class="h4 card-title mb-0">${persona.nombre}</h2>
                                <small class="text-muted">${persona.rol}</small>
                            </div>
                            <span class="badge bg-light text-dark border">${persona.ubicacion}</span>
                        </div>

                        <hr>

                        <div class="mb-2">
                            <span class="text-muted small d-block">Correo electrónico</span>
                            <div class="d-flex justify-content-between align-items-center gap-2">
                                <a href="mailto:${persona.correo}" class="text-decoration-none fw-medium">${persona.correo}</a>
                                <button type="button" class="btn btn-outline-secondary btn-sm" onclick="copiarDato('${persona.correo}', 'Correo de ${persona.nombre} copiado')">
                                    Copiar
                                </button>
                            </div>
                        </div>

                        <div class="mb-3">
                            <span class="text-muted small d-block">Teléfono</span>
                            <div class="d-flex justify-content-between align-items-center gap-2">
                                <a href="tel:${persona.telefono.replace(/\s+/g, '')}" class="text-decoration-none fw-medium">${persona.telefono}</a>
                                <button type="button" class="btn btn-outline-secondary btn-sm" onclick="copiarDato('${persona.telefono}', 'Teléfono de ${persona.nombre} copiado')">
                                    Copiar
                                </button>
                            </div>
                        </div>

                        <div class="mt-auto pt-2">
                            <span class="text-muted small d-block mb-2">Redes sociales</span>
                            <div class="d-flex flex-wrap gap-2">
                                ${botonesRedes}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

async function copiarDato(valor, mensajeToast) {
    try {
        await navigator.clipboard.writeText(valor);
        mostrarToast(mensajeToast);
    } catch {
        mostrarToast(`Dato: ${valor}`);
    }
}

function mostrarToast(texto) {
    const toastEl = document.getElementById("toast-copiado");
    const bodyEl = document.getElementById("toast-mensaje");
    if (!toastEl || !bodyEl) return;

    bodyEl.textContent = texto;
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl);
    toast.show();
}

function configurarFormularioContacto() {
    const form = document.getElementById("form-contacto");
    const aviso = document.getElementById("aviso-enviado");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nuevoMensaje = {
            id: Date.now(),
            para: document.getElementById("destinatario").value,
            de: document.getElementById("remitente").value.trim(),
            mensaje: document.getElementById("mensaje").value.trim(),
            fecha: new Date().toLocaleString()
        };

        const buzón = JSON.parse(localStorage.getItem("mensajesContacto")) || [];
        buzón.unshift(nuevoMensaje);
        localStorage.setItem("mensajesContacto", JSON.stringify(buzón));

        form.reset();
        if (aviso) {
            aviso.textContent = `Mensaje guardado para ${nuevoMensaje.para}.`;
            aviso.classList.remove("d-none");
        }
    });
}

function actualizarEnlaceCatalogoSegunSesion() {
    const usuario = localStorage.getItem("usuarioActivo");
    const rol = localStorage.getItem("rolUsuario");
    const linkCatalogo = document.querySelector('#nav-contacto a[href*="invitado.html"]');
    if (!linkCatalogo || !usuario) return;

    linkCatalogo.href = rol === "admin" ? "../../admin.html" : "../../usuario.html";
}

renderizarTarjetasEquipo();
configurarFormularioContacto();
actualizarEnlaceCatalogoSegunSesion();
