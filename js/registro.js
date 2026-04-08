document.addEventListener("DOMContentLoaded", () => {
    const formRegistro = document.getElementById("formRegistro");
    const username = document.getElementById("username");
    const pass1 = document.getElementById("pass1");
    const pass2 = document.getElementById("pass2");

    const errorUser = document.getElementById("errorUser");
    const errorPass = document.getElementById("errorPass");

    formRegistro.addEventListener("submit", (e) => {
        e.preventDefault();

        let isValid = true;

        if (username.value.trim().length < 5) {
            errorUser.textContent = "El usuario debe tener al menos 5 caracteres.";
            isValid = false;
        } else {
            errorUser.textContent = "";
        }
        if (pass1.value === "" || pass1.value !== pass2.value) {
            errorPass.textContent = "Las contraseñas no coinciden o están vacías.";
            isValid = false;
        } else {
            errorPass.textContent = "";
        }

        if (isValid) {
            console.log("Formulario válido. ¡Registro exitoso!");
        }
    });
});