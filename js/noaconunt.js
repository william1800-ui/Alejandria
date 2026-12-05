document.addEventListener("DOMContentLoaded", async() => {
sessionStorage.setItem('sesionType', "Invitado");
});

function mensajeLog(){
    alert("Debes iniciar sesión");
            return;
}