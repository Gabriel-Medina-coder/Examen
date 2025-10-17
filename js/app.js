let Nombre = document.getElementById("Nombre");
let Correo = document.getElementById("Correo");
let Edad = document.getElementById("Edad");
let Pais = document.getElementById("pais");
let Mensaje = document.querySelector(".mensaje");
let btnEnviar = document.getElementById("btnEnviar");

function guardarLocalStorage(){
    localStorage.setItem("Nombre", Nombre.value);
    localStorage.setItem("Correo", Correo.value);
    localStorage.setItem("Edad", Edad.value);
    localStorage.setItem("Pais", Pais.value);
}

function cargarLocalStorage(){
    if(localStorage.getItem("Nombre") !== null){
        Nombre.value = localStorage.getItem("Nombre");
    }
    if(localStorage.getItem("Correo") !== null){
        Correo.value = localStorage.getItem("Correo");
    }
    if(localStorage.getItem("Edad") !== null){
        Edad.value = localStorage.getItem("Edad");
    }
    if(localStorage.getItem("Pais") !== null){
        Pais.value = localStorage.getItem("Pais");
    }
}

btnEnviar.addEventListener("click", function(){
    if(Nombre.value === "" || Correo.value === "" || Edad.value === "" || Pais.value === ""){
        Mensaje.innerHTML = "<p class = 'error-msg'>Por favor, complete todos los campos.</p>";
    }else{
        Mensaje.innerHTML = "<p class = 'approved-msg'>¡Formulario enviado con éxito!</p>";
        guardarLocalStorage();
    }
});

document.addEventListener("DOMContentLoaded", cargarLocalStorage);