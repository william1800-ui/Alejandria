function cerrarSesion(){
    sessionStorage.removeItem('sesionActiva');
    sessionStorage.removeItem('sesionType');
    window.location.href="../index.html"
} 