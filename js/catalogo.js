document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("contenedor");
    const mensaje = document.getElementById("mensaje");
    const cargando = document.getElementById("cargando");
    const formBusqueda = document.getElementById("form-busqueda");
    const inputBusqueda = document.getElementById("input-busqueda");
    const btnAnterior = document.getElementById("btn-anterior");
    const btnSiguiente = document.getElementById("btn-siguiente");
    const navUserSection = document.getElementById("nav-user-section");
    const tituloP = document.getElementById("tituloP");

    function sincronizarSesionNavbar() {
        if (!navUserSection) return;

        const rawSesion = sessionStorage.getItem("sesionActiva");
        const tipoSesion = sessionStorage.getItem("sesionType");

        if (!rawSesion && !tipoSesion) return;

        try {
            const sesion = rawSesion ? JSON.parse(rawSesion) : {};
            const usuario = sesion.user || tipoSesion || "Usuario";
            const rol = sesion.rol || tipoSesion || "";

            if (tituloP && rol) {
                tituloP.textContent = `Catálogo - ${rol.toLowerCase()}`;
            }

            navUserSection.innerHTML = `
                <span class="badge bg-success text-light">${usuario}${rol ? ` (${rol})` : ""}</span>
                <button type="button" id="btn-cerrar-sesion-nav" class="btn btn-outline-danger btn-sm">
                    Cerrar sesión
                </button>
            `;

            document.getElementById("btn-cerrar-sesion-nav")?.addEventListener("click", () => {
                sessionStorage.removeItem("sesionActiva");
                sessionStorage.removeItem("sesionType");
                window.location.href = "../index.html";
            });
        } catch (error) {
            console.warn("Error al leer sesionActiva:", error);
        }
    }

    sincronizarSesionNavbar();

    let urlActual = "https://gutendex.com/books";
    let urlSiguiente = null;
    let urlAnterior = null;

    async function cargarLibros(url) {
        mensaje.textContent = "";
        contenedor.innerHTML = "";
        cargando.classList.remove("d-none");
        btnAnterior.disabled = true;
        btnSiguiente.disabled = true;

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error("Error en la petición a Gutendex");

            const data = await res.json();
            urlSiguiente = data.next;
            urlAnterior = data.previous;

            btnAnterior.disabled = !urlAnterior;
            btnSiguiente.disabled = !urlSiguiente;

            if (data.results.length === 0) {
                mensaje.textContent = "No se encontraron libros con esa búsqueda.";
                return;
            }

            const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
            const reacciones = JSON.parse(localStorage.getItem("reaccionesLibros")) || {};

            let html = "";

            for (const element of data.results) {
                const autor = element.authors?.length > 0
                    ? element.authors.map(a => a.name).join(", ")
                    : "Autor desconocido";

                const resumen = element.summaries?.length > 0
                    ? element.summaries[0]
                    : "No hay resumen disponible.";

                const portada = element.formats["image/jpeg"] || "https://placehold.co/300x400?text=Sin+portada";
                const enlace = element.formats["text/html"] || `https://www.gutenberg.org/ebooks/${element.id}`;
                const idiomas = element.languages?.length > 0 ? element.languages.join(", ").toUpperCase() : "N/A";

                const esFavorito = favoritos.includes(element.id);
                const reaccion = reacciones[element.id] || { likes: 0, dislikes: 0, miReaccion: null };

                const claseLike = reaccion.miReaccion === "like" ? "btn-success" : "btn-outline-success";
                const claseDislike = reaccion.miReaccion === "dislike" ? "btn-danger" : "btn-outline-danger";

                html += `
                    <div class="col">
                        <div class="card h-100 shadow-sm border-secondary">
                            <img src="${portada}" class="card-img-top" alt="${element.title}" 
                                 style="height: 250px; object-fit: cover;">
                            
                            <div class="card-body d-flex flex-column">
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <span class="badge bg-light text-dark border">
                                        Idioma: ${idiomas}
                                    </span>
                                    <small class="text-muted">
                                        <i class="bi bi-download"></i> ${element.download_count}
                                    </small>
                                </div>

                                <h5 class="card-title fw-bold mb-1">${element.title}</h5>
                                <h6 class="text-secondary mb-2">${autor}</h6>

                                <p class="card-text text-secondary"
                                   style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                                    ${resumen}
                                </p>

                                <hr class="mt-auto">

                                <div class="d-flex justify-content-between align-items-center">
                                    <a href="${enlace}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                                        Leer
                                    </a>

                                    <div class="btn-group">
                                        <button class="btn ${claseLike}" data-accion="like" data-id="${element.id}">
                                            <i class="bi bi-hand-thumbs-up"></i> ${reaccion.likes}
                                        </button>

                                        <button class="btn ${claseDislike}" data-accion="dislike" data-id="${element.id}">
                                            <i class="bi bi-hand-thumbs-down"></i> ${reaccion.dislikes}
                                        </button>

                                        <button class="btn btn-outline-warning" data-accion="favorito" data-id="${element.id}">
                                            <i class="bi ${esFavorito ? 'bi-star-fill' : 'bi-star'}"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }

            contenedor.innerHTML = html;

        } catch (error) {
            mensaje.textContent = "Error al cargar los libros de Gutendex.";
            console.error(error);
        } finally {
            cargando.classList.add("d-none");
        }
    }

    // Carga inicial
    cargarLibros(urlActual);

    // Buscador
    formBusqueda.addEventListener("submit", (e) => {
        e.preventDefault();
        const termino = inputBusqueda.value.trim();
        const url = termino 
            ? `https://gutendex.com/books?search=${encodeURIComponent(termino)}`
            : "https://gutendex.com/books";
        cargarLibros(url);
    });

    // Paginación
    btnAnterior.addEventListener("click", () => {
        if (urlAnterior) cargarLibros(urlAnterior);
    });

    btnSiguiente.addEventListener("click", () => {
        if (urlSiguiente) cargarLibros(urlSiguiente);
    });

    // Delegación de eventos para Likes, Dislikes y Favoritos
    contenedor.addEventListener("click", (e) => {
        const boton = e.target.closest("button[data-accion]");
        if (!boton) return;

        const id = Number(boton.dataset.id);
        const accion = boton.dataset.accion;

        const reacciones = JSON.parse(localStorage.getItem("reaccionesLibros")) || {};
        let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

        if (accion === "like" || accion === "dislike") {
            if (!reacciones[id]) {
                reacciones[id] = { likes: 0, dislikes: 0, miReaccion: null };
            }

            const reaccion = reacciones[id];

            if (accion === "like") {
                if (reaccion.miReaccion === "like") {
                    reaccion.likes--;
                    reaccion.miReaccion = null;
                } else {
                    if (reaccion.miReaccion === "dislike") reaccion.dislikes--;
                    reaccion.likes++;
                    reaccion.miReaccion = "like";
                }
            } else {
                if (reaccion.miReaccion === "dislike") {
                    reaccion.dislikes--;
                    reaccion.miReaccion = null;
                } else {
                    if (reaccion.miReaccion === "like") reaccion.likes--;
                    reaccion.dislikes++;
                    reaccion.miReaccion = "dislike";
                }
            }

            localStorage.setItem("reaccionesLibros", JSON.stringify(reacciones));

            const tarjeta = boton.closest(".card");
            const btnLike = tarjeta.querySelector('[data-accion="like"]');
            const btnDislike = tarjeta.querySelector('[data-accion="dislike"]');

            btnLike.innerHTML = `<i class="bi bi-hand-thumbs-up"></i> ${reaccion.likes}`;
            btnDislike.innerHTML = `<i class="bi bi-hand-thumbs-down"></i> ${reaccion.dislikes}`;

            // Actualizar estilos visuales
            btnLike.className = `btn ${reaccion.miReaccion === "like" ? "btn-success" : "btn-outline-success"}`;
            btnDislike.className = `btn ${reaccion.miReaccion === "dislike" ? "btn-danger" : "btn-outline-danger"}`;

        } else if (accion === "favorito") {
            if (favoritos.includes(id)) {
                favoritos = favoritos.filter(libroId => libroId !== id);
                boton.innerHTML = '<i class="bi bi-star"></i>';
            } else {
                favoritos.push(id);
                boton.innerHTML = '<i class="bi bi-star-fill"></i>';
            }
            localStorage.setItem("favoritos", JSON.stringify(favoritos));
        }
    });
});
