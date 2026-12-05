document.addEventListener("DOMContentLoaded", async () => {
    let tipoInicio = sessionStorage.getItem("sesionType");

    let btnInicio = document.getElementById("btnInicio");
    let btnCatalogo = document.getElementById("btnCatalogo");
    let btnBiblioteca = document.getElementById("btnBiblioteca");
    let btnPerfil = document.getElementById("btnPerfil");
    let btnContacto = document.getElementById("btnContacto");

    if (tipoInicio === "Invitado") {
        procesosInvitado();
    }else if (tipoInicio === "Administrador") {
        procesosAdmin();
    } else if(tipoInicio === "Cliente") {
        procesosCliente();
    }  
});
function procesosInvitado(){

    btnInicio.href = '../../index.html';
    btnCatalogo.href = '../../index.html';
    
    btnBiblioteca.innerHTML = `
        <a class="btn btn-outline-secondary" onclick="mensajeLog()">
        <i class="bi bi-lock"></i> Mi biblioteca</a>`;
        
    btnPerfil.innerHTML =`      
            <a class="btn btn-outline-secondary" onclick="mensajeLog()">
            <i class="bi bi-lock"></i> Perfil</a>`;
    
    btnContacto.href = 'contacto.html';
}

function procesosCliente(){
    btnInicio.href = '../../index.html';
    btnCatalogo.href = '../../index.html';
    btnBiblioteca.href = '../../index.html';
    btnPerfil.href = '../../index.html';     
    btnContacto.href = '../../index.html';
}

function procesosAdmin(){
    btnInicio.href = '../../index.html';
    btnCatalogo.href = '../../index.html';
    btnBiblioteca.href = '../../index.html';
    btnPerfil.href = '../../index.html';     
    btnContacto.href = '../../index.html';    
}


function cerrarSesion(){
    sessionStorage.removeItem('sesionActiva');
    sessionStorage.removeItem('sesionType');
    window.location.href="../index.html"
} 

function mensajeLog(){
    alert("Debes iniciar sesión");
            return;
}