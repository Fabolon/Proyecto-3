let usuarioRegistrado = {
    nombre: "Fabio",
    apellido: "Nazario",
    cuenta: "Ronyela",
    pin: "2240",
    saldo: 100000
}; 

let cuentaRegistrada = prompt("Ingrese su usuario");

if (cuentaRegistrada !== usuarioRegistrado.cuenta) {
    alert("Usuario no encontrado, verifique o acérquese a una sucursal");
} else {
    let claveRegistrada = prompt("Ingrese su pin");
    let usuarioAutenticado = false;

    let retirarDinero1;
    let deseaOtroRetiro = false;
    let primerRetiroExitoso = false;
    let realizarRetiro2;

    if (claveRegistrada === usuarioRegistrado.pin) {
        usuarioAutenticado = true;
        alert("Bienvenido, " + usuarioRegistrado.nombre + " " + usuarioRegistrado.apellido + ", ¿Desea retirar?");
    } else {
        alert("Datos incorrectos, verifique o acérquese a sucursal");
    }

    // Primer intento de retiro
    if (usuarioAutenticado) {
        do {
            retirarDinero1 = prompt("¿Cuánto desea retirar? Tu saldo actual es: $" + usuarioRegistrado.saldo);
            retirarDinero1 = parseFloat(retirarDinero1);

            if (isNaN(retirarDinero1) || retirarDinero1 <= 0) {
                alert("Ingrese un valor numérico válido.");
            } else if (retirarDinero1 > usuarioRegistrado.saldo) {
                alert("Saldo insuficiente. Intente con un monto menor.");
            }
        } while (isNaN(retirarDinero1) || retirarDinero1 <= 0 || retirarDinero1 > usuarioRegistrado.saldo);

        // Si el retiro es válido, lo procesamos
        usuarioRegistrado.saldo -= retirarDinero1;
        alert("Retiro exitoso. Nuevo saldo disponible: $" + usuarioRegistrado.saldo);
        primerRetiroExitoso = true;
        deseaOtroRetiro = confirm("¿Desea realizar otro retiro?");
    }

    // Segundo intento de retiro
    if (usuarioAutenticado && primerRetiroExitoso && deseaOtroRetiro) {
        do {
            realizarRetiro2 = prompt("¿Cuánto desea retirar? Tu saldo actual es: $" + usuarioRegistrado.saldo);
            realizarRetiro2 = parseFloat(realizarRetiro2);

            if (isNaN(realizarRetiro2) || realizarRetiro2 <= 0) {
                alert("Ingrese un valor numérico válido.");
            } else if (realizarRetiro2 > usuarioRegistrado.saldo) {
                alert("Saldo insuficiente. Intente con un monto menor.");
            }
        } while (isNaN(realizarRetiro2) || realizarRetiro2 <= 0 || realizarRetiro2 > usuarioRegistrado.saldo);

        usuarioRegistrado.saldo -= realizarRetiro2;
        alert("Retiro exitoso. Nuevo saldo: $" + usuarioRegistrado.saldo + ". Gracias por usar nuestros servicios");
    } else if (usuarioAutenticado && primerRetiroExitoso && !deseaOtroRetiro) {
        alert("Gracias por usar nuestros servicios");
    }
}
