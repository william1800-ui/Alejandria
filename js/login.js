const registros = [
    { user: "will", pass: "admin123", rol: "Administrador", url: "admin.html" },
    { user: "dann", pass: "user123", rol: "Administrador", url: "admin.html" }
];

document.getElementById("btnIngresar")?.addEventListener("click", (e) => {
    e.preventDefault();

    const inputUser = document.getElementById("username").value.trim();
    const inputPass = document.getElementById("password").value.trim();

    const usuarioAutenticado = registros.find(
        u => u.user === inputUser && u.pass === inputPass
    );

    if (usuarioAutenticado) {
        sessionStorage.setItem("sesionActiva", JSON.stringify(usuarioAutenticado));
        sessionStorage.setItem("sesionType", usuarioAutenticado.rol);
        window.location.href = usuarioAutenticado.url;
    } else {
        document.getElementById("mensaje")?.classList.remove("d-none");
    }
});
