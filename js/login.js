 //lista de personas (roles)
const registros = [
    {user:'will', pass:'admin123', rol:'Administrador', url:'admin.html'},
    {user:'dann', pass:'admin321', rol:'Administrador', url:'admin.html'},
    {user:'user1', pass:'user123', rol:'Cliente', url:'cliente.html'},
];

document.getElementById("btnIngresar").addEventListener("click",async (e) => {
    e.preventDefault()
    
    var inputUser = document.getElementById("username").value.trim(); 
    var inputPass = document.getElementById("password").value.trim();

    const usuarioAutenticado = registros.find(u=> u.user === inputUser && u.pass === inputPass);

    if(usuarioAutenticado){
        sessionStorage.removeItem('sesionType');
        sessionStorage.setItem('sesionActiva', JSON.stringify(usuarioAutenticado));
        sessionStorage.setItem('sesionType', JSON.stringify(usuarioAutenticado. rol));
        window.location.href = usuarioAutenticado.url
    }else{
        document.getElementById('mensaje').classList.remove('d-none');
    }
});

//funcion para saltarse el login
function saltarLoginSiAutenticado(){
    const sesion = Json.parse(sessionStorage.getItem('sesionActiva'));
    if (sesion){
        window.location.href = sesion.url
    }
}