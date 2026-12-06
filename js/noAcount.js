document.addEventListener("DOMContentLoaded", async() => {
sessionStorage.setItem('sesionType', "Invitado");
});

function mensajeLog(){
    alert("Debes iniciar sesión");
            return;
}
function Ingresar() {
    try {
        window.location.href = 'login.html';

    } catch (error) {
        try {
            window.location.href = '.html/login.html';
            
        } catch (error) {
            
        }
    }
}