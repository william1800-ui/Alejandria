document.addEventListener("DOMContentLoaded", async () => {
    const avatarInicial = document.getElementById("avatar-inicial");
    const perfilNombre = document.getElementById("perfil-nombre");
    const perfilBio = document.getElementById("perfil-bio");
    const tituloLibros = document.getElementById("titulo-libros-perfil");
    const contenedorLibros = document.getElementById("contenedor-perfil-libros");
    const mensajePerfil = document.getElementById("mensaje-perfil");
    const cargandoPerfil = document.getElementById("cargando-perfil");

    const formEditar = document.getElementById("form-editar-perfil");
    const inputNombre = document.getElementById("input-nombre-perfil");
    const inputBio = document.getElementById("input-bio-perfil");
    const modalEl = document.getElementById("modalEditarPerfil");

    function obtenerUsuarioActual() {
        try {
            const sesion = JSON.parse(sessionStorage.getItem("sesionActiva"));
            if (sesion && sesion.user) {
                return {
                    clave: sesion.user.toLowerCase(),
                    nombreDefault: sesion.user,
                    bioDefault: `Cuenta ${sesion.rol || "activa"} en Alejandría.`
                };
            }
        } catch (e) {
            console.warn("No se pudo leer sesionActiva:", e);
        }

        const tipo = sessionStorage.getItem("sesionType") || "Invitado";
        return {
            clave: tipo.toLowerCase(),
            nombreDefault: tipo,
            bioDefault: "Lector en Alejandría."
        };
    }

    function obtenerClavePerfil() {
        const actual = obtenerUsuarioActual();
        return `perfilAlejandria_${actual.clave}`;
    }

    function cargarDatosPerfil() {
        const actual = obtenerUsuarioActual();
        const claveStorage = obtenerClavePerfil();

        const guardado = JSON.parse(localStorage.getItem(claveStorage)) || {
            nombre: actual.nombreDefault,
            bio: actual.bioDefault
        };

        if (perfilNombre) perfilNombre.textContent = guardado.nombre;
        if (perfilBio) perfilBio.textContent = guardado.bio;
        if (avatarInicial) {
            avatarInicial.textContent = guardado.nombre.trim().charAt(0).toUpperCase() || "A";
        }
        if (inputNombre) inputNombre.value = guardado.nombre;
        if (inputBio) inputBio.value = guardado.bio;
    }

    if (formEditar) {
        formEditar.addEventListener("submit", (e) => {
            e.preventDefault();
            const claveStorage = obtenerClavePerfil();

            const nuevoPerfil = {
                nombre: inputNombre.value.trim(),
                bio: inputBio.value.trim()
            };

            localStorage.setItem(claveStorage, JSON.stringify(nuevoPerfil));
            cargarDatosPerfil();

            if (modalEl && window.bootstrap) {
                const instanciaModal = bootstrap.Modal.getInstance(modalEl);
                if (instanciaModal) instanciaModal.hide();
            }
        });
    }

    async function cargarLibrosGutendex() {
        if (!contenedorLibros) return;

        if (mensajePerfil) mensajePerfil.textContent = "";
        contenedorLibros.innerHTML = "";
        if (cargandoPerfil) cargandoPerfil.classList.remove("d-none");

        try {
            const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
            const idsLimpios = [...new Set(
                favoritos
                    .map(id => (typeof id === "object" && id !== null ? Number(id.id) : Number(id)))
                    .filter(id => !Number.isNaN(id))
            )];

            let libros = [];

            if (idsLimpios.length > 0) {
                if (tituloLibros) {
                    tituloLibros.textContent = `Mis libros favoritos (${idsLimpios.length})`;
                }

                const respuestas = await Promise.all(
                    idsLimpios.map(async (id) => {
                        const r = await fetch(`https://gutendex.com/books/${id}`);
                        if (!r.ok) return null;
                        return await r.json();
                    })
                );

                libros = respuestas.filter(libro => libro && libro.id);
            } else {
                if (tituloLibros) tituloLibros.textContent = "Recomendados de Gutendex";
                const res = await fetch("https://gutendex.com/books?page=1");
                if (!res.ok) throw new Error("Error al consultar Gutendex");
                const data = await res.json();
                libros = (data.results || []).slice(0, 6);
            }

            if (libros.length === 0) {
                contenedorLibros.innerHTML = `
                    <div class="col-12">
                        <div class="card border-0 shadow-sm rounded-4 p-4 text-center text-secondary">
                            No se encontraron libros favoritos para mostrar.
                        </div>
                    </div>
                `;
                return;
            }

            let html = "";
            for (const libro of libros) {
                const autor = libro.authors?.length > 0
                    ? libro.authors.map(a => a.name).join(", ")
                    : "Autor desconocido";
                const resumen = libro.summaries?.length > 0
                    ? libro.summaries[0]
                    : "No hay resumen disponible.";
                const portada = libro.formats?.["image/jpeg"] || "https://placehold.co/300x400?text=Sin+portada";
                const enlace = libro.formats?.["text/html"] || `https://www.gutenberg.org/ebooks/${libro.id}`;
                const idiomas = libro.languages?.length > 0 ? libro.languages.join(", ").toUpperCase() : "N/A";

                html += `
                    <div class="col">
                        <div class="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">
                            <img src="${portada}" class="card-img-top" alt="${libro.title}"
                                 style="height: 220px; object-fit: cover;">
                            <div class="card-body d-flex flex-column">
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <span class="badge bg-light text-dark border">Idioma: ${idiomas}</span>
                                    <small class="text-muted"><i class="bi bi-download"></i> ${libro.download_count}</small>
                                </div>
                                <h5 class="card-title fw-bold mb-1">${libro.title}</h5>
                                <h6 class="text-secondary mb-2">${autor}</h6>
                                <p class="card-text text-secondary small"
                                   style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                                    ${resumen}
                                </p>
                                <a href="${enlace}" target="_blank" rel="noopener noreferrer"
                                   class="btn btn-primary btn-sm mt-auto align-self-start">
                                    Leer libro
                                </a>
                            </div>
                        </div>
                    </div>
                `;
            }

            contenedorLibros.innerHTML = html;
        } catch (error) {
            if (mensajePerfil) {
                mensajePerfil.textContent = "No se pudieron cargar los libros de Gutendex.";
            }
            console.error(error);
        } finally {
            if (cargandoPerfil) cargandoPerfil.classList.add("d-none");
        }
    }

    cargarDatosPerfil();
    cargarLibrosGutendex();
});
