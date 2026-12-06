let tipoInicio;
document.addEventListener("DOMContentLoaded", async () => {    
    tipoInicio = sessionStorage.getItem("sesionType");

    let btnInicio = document.getElementById("btnInicio");
    let btnCatalogo = document.getElementById("btnCatalogo");
    let btnBiblioteca = document.getElementById("btnBiblioteca");
    let btnPerfil = document.getElementById("btnPerfil");
    let btnContacto = document.getElementById("btnContacto");

    if (tipoInicio === "Invitado" || tipoInicio === null ) {
        procesosInvitado();
    }else if (tipoInicio === "Administrador") {
        procesosAdmin();
    } else if(tipoInicio === "Cliente") {
        console.log("hola");
        procesosCliente();
    }  
});
function procesosInvitado(){

    btnInicio.href = '../index.html';
    btnCatalogo.href = 'catalogo.html';
    
    btnBiblioteca.innerHTML = `
        <a class="btn btn-outline-secondary" onclick="mensajeLog()">
        <i class="bi bi-lock"></i> Mi biblioteca</a>`;
        
    btnPerfil.innerHTML =`      
            <a class="btn btn-outline-secondary" onclick="mensajeLog()">
            <i class="bi bi-lock"></i> Perfil</a>`;
    
    btnContacto.href = 'contacto.html';

    document.getElementById('tituloP').textContent += " - invitado"
}

function procesosCliente(){
    btnInicio.href = 'cliente.html';
    btnCatalogo.href = 'catalogo.html';
    btnBiblioteca.href = 'misLibros.html';
    btnPerfil.href = 'perfil.html';     
    btnContacto.href = 'contacto.html';

    document.getElementById('nav-user-section').innerHTML = `<div class="d-flex align-items-center gap-2" id="nav-user-section">
            <a class="btn btn-outline-danger" onclick="cerrarSesion()">Cerrar sesión</a>
        </div>`
    document.getElementById('tituloP').textContent += " - cliente"
}

function procesosAdmin(){
    btnInicio.href = 'admin.html';
    btnCatalogo.href = 'catalogo.html';
    btnBiblioteca.href = 'misLibros.html';
    btnPerfil.href = 'perfil.html';     
    btnContacto.href = 'contacto.html';    

    let nav = document.getElementById('nav');
    nav.classList.remove('bg-dark');
    nav.style.backgroundColor = "#58349A";
    
    document.getElementById('nav-user-section').innerHTML = `<div class="d-flex align-items-center gap-2" id="nav-user-section">
            <a class="btn btn-outline-danger" onclick="cerrarSesion()">Cerrar sesión</a>
        </div>`
    document.getElementById('tituloP').textContent += " - administrador"
}

function cerrarSesion(){
    sessionStorage.removeItem('sesionActiva');
    sessionStorage.removeItem('sesionType');
    window.location.href = '../index.html';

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

function mensajeLog(){
    alert("Debes iniciar sesión");
            return;
}