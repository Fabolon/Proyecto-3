function preguntarSiONo(mensaje) {
    let respuesta;
    do {
        respuesta = prompt(mensaje).toLowerCase();
    } while (respuesta !== "si" && respuesta !== "no");
    return respuesta;
}

let nombre = prompt("¿Cuál es tu nombre?");
alert("Hola " + nombre);
console.log("Nombre:", nombre);

let edad = parseInt(prompt("Ingresa tu edad"));
console.log("Edad:", edad);

let invit = preguntarSiONo("¿Alguien te invitó al evento? (si / no)");
console.log("Invitado:", invit);

if (edad >= 18 && invit === "si") {
    alert("¡Puedes pasar al evento!");
} else {
    alert("Lo siento, no puedes entrar.");
}
