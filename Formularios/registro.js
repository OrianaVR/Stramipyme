
const movPag = document.querySelector(".movPag");
const btn_adelante2 = document.querySelector(".sigPag");

const btn_atras1 = document.querySelector(".volver-pag1");
const btn_adelante3 = document.querySelector(".adelantar-pag3");
const btn_atras2 = document.querySelector(".volver-pag2");
const btn_adelante4 = document.querySelector(".adelantar-pag4");
const btn_atras3 = document.querySelector(".volver-pag3");
const btn_final = document.querySelector(".fin");

const progressText = document.querySelectorAll(".paso p");
const progressCheck = document.querySelectorAll(".paso .check");
const num = document.querySelectorAll(".paso .num");

let max = 4;
let cont = 1;

btn_adelante2.addEventListener("click", function(e){
    e.preventDefault();

    movPag.style.marginLeft = "-50%";
    num[cont - 1].classList.add("active");
    progressText[cont - 1].classList.add("active");
    progressCheck[cont - 1].classList.add("active");
    cont += 1;
    });

btn_adelante3.addEventListener("click", function(e){
    e.preventDefault();

    movPag.style.marginLeft = "-100%";
        num[cont - 1].classList.add("active");
    progressText[cont - 1].classList.add("active");
    progressCheck[cont - 1].classList.add("active");
    cont += 1;
});

btn_adelante4.addEventListener("click", function(e){
    e.preventDefault();

    movPag.style.marginLeft = "-150%";
        num[cont - 1].classList.add("active");
    progressText[cont - 1].classList.add("active");
    progressCheck[cont - 1].classList.add("active");
    cont += 1;
});

btn_final.addEventListener("click", function(){
alert("te registraste");
num[cont - 1].classList.add("active");
progressText[cont - 1].classList.add("active");
progressCheck[cont - 1].classList.add("active");
cont += 1;
});

btn_atras1.addEventListener("click", function(e){
    e.preventDefault();

    movPag.style.marginLeft = "0%";
    num[cont - 2].classList.remove("active");
    progressText[cont - 2].classList.remove("active");
    progressCheck[cont - 2].classList.remove("active");
    cont -= 1;
});

btn_atras2.addEventListener("click", function(e){
    e.preventDefault();

    movPag.style.marginLeft = "-50%";
        num[cont - 2].classList.remove("active");
    progressText[cont - 2].classList.remove("active");
    progressCheck[cont - 2].classList.remove("active");
    cont -= 1;
});

btn_atras3.addEventListener("click", function(e){
    e.preventDefault();

    movPag.style.marginLeft = "-100%";
        num[cont - 2].classList.remove("active");
    progressText[cont - 2].classList.remove("active");
    progressCheck[cont - 2].classList.remove("active");
    cont -= 1;
});

function mostrarcontraseña(){
    var x = document.getElementById("contraseña");
    var y = document.getElementById("ocultar");
    var z = document.getElementById("mostrar");

    if (x.type =='password'){
        x.type ="text";
        y.style.display ="block";
        z.style.display ="none";
    }else{
        x.type ="password";
        y.style.display ="none";
        z.style.display ="block";
    }
}

const formulario = document.getElementById('formulario');
const inputs = document.querySelectorAll('#formulario input');


const expresiones = {
	usuario: /^[a-zA-Z0-9\_\-]{4,16}$/, // Letras, numeros, guion y guion_bajo
	nombre: /^[a-zA-ZÀ-ÿ\s]{1,40}$/, // Letras y espacios, pueden llevar acentos.
	password: /^.{4,12}$/, // 4 a 12 digitos.
	correo: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
	telefono: /^\d{7,14}$/ // 7 a 14 numeros.
}

const validarFormulario= (e) => {
    switch (e.target.name){
        case "Nombre":
        validarCampo(expresiones.nombre, e.target.value, 'Nombre');
        break;
        case "Nombre":
        
        break;
        case "Apellido":
        
        break;
        case "persona":
        
        break;
        case "Fechnac":
        
        break;
        case "Nomempre":
        
        break;
        case "Vocempre":
        
        break;
        
    }
}

const validarCampo = (expresion, input, campo) => {
    if(expresion.test(input.value)){
        document.getElementById(`${campo}-error`).classList.remove('.error');
    }else{
        document.getElementById(`${campo}-error`).classList.add('.error');
    }
}

inputs.forEach((input) => {
    input.addEventListener('keyup', validarFormulario);
    input.addEventListener('blur', validarFormulario);

});



