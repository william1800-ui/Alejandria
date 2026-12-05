document.addEventListener("DOMContentLoaded", async() => {
sessionStorage.setItem('sesionType', JSON.stringify("Invitado"));
});

function mensajeLog(){
    alert("Debes iniciar sesión");
            return;
}