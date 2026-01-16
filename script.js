const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const edad = document.getElementById("edad");
const btnEnviar = document.getElementById("btnEnviar");

function setValido(input, errorId, mensaje) {
    input.classList.add("valido");
    input.classList.remove("invalido");
    document.getElementById(errorId).textContent = mensaje;
}

function setInvalido(input, errorId, mensaje) {
    input.classList.add("invalido");
    input.classList.remove("valido");
    document.getElementById(errorId).textContent = mensaje;
}

function validarNombre() {
    if (nombre.value.length >= 3) {
        setValido(nombre, "errorNombre", "");
        return true;
    }
    setInvalido(nombre, "errorNombre", "Mínimo 3 caracteres");
    return false;
}

function validarEmail() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (regex.test(email.value)) {
        setValido(email, "errorEmail", "");
        return true;
    }
    setInvalido(email, "errorEmail", "Correo inválido");
    return false;
}

function validarPassword() {
    const regex = /^(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,}$/;
    if (regex.test(password.value)) {
        setValido(password, "errorPassword", "");
        return true;
    }
    setInvalido(password, "errorPassword", "8 caracteres, número y símbolo");
    return false;
}

function validarConfirmacion() {
    if (confirmPassword.value === password.value && confirmPassword.value !== "") {
        setValido(confirmPassword, "errorConfirm", "");
        return true;
    }
    setInvalido(confirmPassword, "errorConfirm", "No coinciden");
    return false;
}

function validarEdad() {
    if (edad.value >= 18) {
        setValido(edad, "errorEdad", "");
        return true;
    }
    setInvalido(edad, "errorEdad", "Debe ser mayor de 18");
    return false;
}

function validarFormulario() {
    const valido =
        validarNombre() &&
        validarEmail() &&
        validarPassword() &&
        validarConfirmacion() &&
        validarEdad();

    btnEnviar.disabled = !valido;
}

nombre.addEventListener("input", validarFormulario);
email.addEventListener("input", validarFormulario);
password.addEventListener("input", validarFormulario);
confirmPassword.addEventListener("input", validarFormulario);
edad.addEventListener("input", validarFormulario);

document.getElementById("registroForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Formulario validado correctamente 🎉");
});
