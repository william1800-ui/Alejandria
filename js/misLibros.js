document.addEventListener("DOMContentLoaded", async () => {
    const contenedor = document.getElementById("contenedor");
    const mensaje = document.getElementById("mensaje");

    try {
        let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
        contenedor.innerHTML = "";

        if (favoritos.length === 0) {
            mensaje.textContent = "Todavía no tienes libros favoritos.";
            return;
        }

        mensaje.textContent = "Cargando tus libros favoritos...";

        for (const id of favoritos) {
            const res = await fetch(`https://gutendex.com/books/${id}`);
            
            if (!res.ok) {
                throw new Error(`No se pudo obtener el libro ${id}`);
            }
            const element = await res.json();

            let autor = element.authors.length > 0
                ? element.authors.map(a => a.name).join(", ")
                : "Autor desconocido";
            let resumen = element.summaries.length > 0
                ? element.summaries[0]
                : "No hay resumen disponible.";
            let portada = element.formats["image/jpeg"]
                || "https://placehold.co/300x400?text=Sin+portada";
            let enlace = element.formats["text/html"]
                || `https://www.gutenberg.org/ebooks/${element.id}`;

            contenedor.innerHTML += `
                <div class="col">
                    <div class="card h-100 shadow-sm border-secondary">
                        <div class="card-body d-flex flex-column">
                            <div class="d-flex justify-content-between">
                                <span class="badge bg-light text-dark border">Mi biblioteca</span>
                                <button class="btn btn-outline-warning btn-sm"
                                        data-accion="quitar"
                                        data-id="${element.id}"><i class="bi bi-star-fill"></i>
                                </button>
                            </div>

                            <h5 class="card-title fw-bold mt-3">${element.title}</h5>
                            <h6 class="text-secondary mb-2">${autor}</h6>
                            <p class="card-text text-secondary"
                               style="
                                   display: -webkit-box;
                                   -webkit-line-clamp: 3;
                                   -webkit-box-orient: vertical;
                                   overflow: hidden;
                               ">${resumen}</p>

                            <hr>

                            <a href="${enlace}"
                               target="_blank"
                               class="btn btn-primary mt-auto">
                                <i class="bi bi-book"></i> Leer libro
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }

        mensaje.textContent = `Tienes ${favoritos.length} libros favoritos.`;

    } catch (error) {

        mensaje.textContent = "Error al cargar tus libros favoritos.";
        console.error(error);

    }
    contenedor.addEventListener("click", (e) => {
        const boton = e.target.closest('button[data-accion="quitar"]');
        
        if (!boton) return;
        const id = Number(boton.dataset.id);
        let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
        favoritos = favoritos.filter(libroId => libroId !== id);
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
        boton.closest(".col").remove();
        mensaje.textContent = favoritos.length === 0
            ? "Todavía no tienes libros favoritos."
            : `Tienes ${favoritos.length} libros favoritos.`;

        console.log("Favoritos actualizados:", favoritos);

    });

});
