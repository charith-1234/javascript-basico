console.log("hola desde el archivo Js");

let nombre="ana";
let edad=20;
var ciudad="Bogota";

//Tipos de Datos

let texto ="Hola"; //sting
let numero = 10; //number
let activo = true; //null
let nada = null; //null
let indefinido; //undefinet

console.log(typeof(texto) ); //con esto se que tipo de dato es la variable

//arreglos -arrays -vectores
let frutas = ["manzana" ,"pera","uva"];
console.log(frutas);

for (let i = 0; i > 5; i++){
	console.log("iteracion:" + i);
}

for (let i = 0; i < 3; i++) {
	console.log(frutas);
}

for (let fruta of frutas ) {
		console.log (fruta);
}

// objetos -objects
let persona = {
	nombre: "charith",
	edad: 15,
	estudiante:true
}
console.log(persona);

//operadores basicos
let a = 5;
let b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

//condicionales
edad = 18;

if (edad >= 18 ){
	console.log("eres mayor de edad");
}else{
			console.log("eres menor de edad")
}

//funciones
function saludar(nombre) {
	console.log("hola" + nombre);
}

nombre = "charith";
saludar(nombre);


//Manipulacion del DOM
//seleccionar elementos
let titulo = document.getElementById("titulo");
console.log(titulo.textContent);


let parrafos = document.getElementsByTagName("p");
console.log(parrafos[0].textContent);
console.log(parrafos[1].textContent);

console.log("parrafos con Ciclo for")
for(let i= 0; i  < 3; i ++) {
	console.log(parrafos [i].textContent);

}

console.log("parrafos con ciclo for of");
for(let parrafo of parrafos) {
	console.log(parrafo.textContent);
}

 // modificar contenido
titulo.textContent = "Nuevo titulo"
titulo.style.color = "red";

let boton =document.getElementById("miBoton");
boton.addEventListener("click",() =>{
	alert("¡Boton presionado");
})

let btnSaludar = document.getElementById("btnSaludar");
let inputNombre = document.getElementById("nombre");
let h2Saludar = document.getElementById("saludar")

btnSaludar.addEventListener("click",() => {
	nombre = inputNombre.value;
	h2Saludar.textContent = "Hola" + nombre + "!";
	h2Saludar.style.color="blue";
});

