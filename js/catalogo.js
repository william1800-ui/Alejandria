document.addEventListener("DOMContentLoaded", async () => {
    const contenedor = document.getElementById("contenedor");
    const mensaje = document.getElementById("mensaje");

    try {
        const res = await fetch("https://gutendex.com/books");

        if (!res.ok) {
            throw new Error("Error en la petición a Gutendex");
        }

        const data = await res.json();
        contenedor.innerHTML = "";

        let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
        let reacciones = JSON.parse(localStorage.getItem("reaccionesLibros")) || {};

        for (const element of data.results) {
            let autor = element.authors.length > 0
                ? element.authors.map(a => a.name).join(", ")
                : "Autor desconocido";
            let resumen = element.summaries.length > 0
                ? element.summaries[0]
                : "No hay resumen disponible.";
            let portada = element.formats["image/jpeg"] || "https://placehold.co/300x400?text=Sin+portada";
            let enlace = element.formats["text/html"] || `https://www.gutenberg.org/ebooks/${element.id}`;

            let esFavorito = favoritos.includes(element.id);

            let reaccion = reacciones[element.id] || {
                likes: 0,
                dislikes: 0,
                miReaccion: null
            };

            contenedor.innerHTML += `
                <div class="col">
                    <div class="card h-100 shadow-sm border-secondary">
                        <div class="card-body d-flex flex-column">
                            <span class="badge bg-light text-dark border align-self-start mb-2">
                                Catálogo local
                            </span>

                            <h5 class="card-title fw-bold mb-1">${element.title}</h5>

                            <h6 class="text-secondary mb-2">${autor}</h6>

                            <p class="card-text text-secondary"
                               style="
                                   display: -webkit-box;
                                   -webkit-line-clamp: 2;
                                   -webkit-box-orient: vertical;
                                   overflow: hidden;
                               ">
                                ${resumen}</p>

                            <hr>

                            <div class="d-flex justify-content-between align-items-center mt-auto">        
                                <a href="${enlace}" target="_blank" class="btn btn-primary">
                                    Leer
                                </a>

                                <div class="btn-group">

                                    <button class="btn btn-outline-success"
                                            data-accion="like"
                                            data-id="${element.id}">
                                        <i class="bi bi-hand-thumbs-up"></i> ${reaccion.likes}
                                    </button>

                                    <button class="btn btn-outline-danger"
                                            data-accion="dislike"
                                            data-id="${element.id}">
                                        <i class="bi bi-hand-thumbs-down"></i> ${reaccion.dislikes}
                                    </button>

                                    <button class="btn btn-outline-warning"
                                            data-accion="favorito"
                                            data-id="${element.id}">
                                        <i class="bi ${esFavorito ? 'bi-star-fill' : 'bi-star'}"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

    } catch (error) {
        mensaje.textContent = "Error al encontrar los libros.";
        console.error(error);
    }

    contenedor.addEventListener("click", (e) => {
        const boton = e.target.closest("button[data-accion]");
        if (!boton) return;

        const id = Number(boton.dataset.id);
        const accion = boton.dataset.accion;

        let reacciones = JSON.parse(localStorage.getItem("reaccionesLibros")) || {};
        let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

        if (accion === "like" || accion === "dislike") {
            if (!reacciones[id]) {
                reacciones[id] = {
                    likes: 0,
                    dislikes: 0,
                    miReaccion: null
                };
            }

            let reaccion = reacciones[id];

            if (accion === "like") {
                if (reaccion.miReaccion === "like") {
                    reaccion.likes--;
                    reaccion.miReaccion = null;
                } else {
                    if (reaccion.miReaccion === "dislike") {
                        reaccion.dislikes--;
                    }
                    reaccion.likes++;
                    reaccion.miReaccion = "like";
                }
            } else {
                if (reaccion.miReaccion === "dislike") {
                    reaccion.dislikes--;
                    reaccion.miReaccion = null;
                } else {
                    if (reaccion.miReaccion === "like") {
                        reaccion.likes--;
                    }
                    reaccion.dislikes++;
                    reaccion.miReaccion = "dislike";
                }
            }
            localStorage.setItem(
                "reaccionesLibros",
                JSON.stringify(reacciones)
            );

            const tarjeta = boton.closest(".card");

            const btnLike = tarjeta.querySelector('[data-accion="like"]');
            const btnDislike = tarjeta.querySelector('[data-accion="dislike"]');

            btnLike.innerHTML =
                `<i class="bi bi-hand-thumbs-up"></i> ${reaccion.likes}`;

            btnDislike.innerHTML =
                `<i class="bi bi-hand-thumbs-down"></i> ${reaccion.dislikes}`;
        }

        else if (accion === "favorito") {

            if (favoritos.includes(id)) {
                favoritos = favoritos.filter(libroId => libroId !== id);
                boton.innerHTML = '<i class="bi bi-star"></i>';
            } else {
                favoritos.push(id);
                boton.innerHTML = '<i class="bi bi-star-fill"></i>';
            }
            localStorage.setItem(
                "favoritos",
                JSON.stringify(favoritos)
            );
            console.log("Favoritos:", favoritos);
        }
    });
});
