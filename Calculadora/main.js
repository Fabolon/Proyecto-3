let continuar = true;
while (continuar) { 
  let numero = parseInt(prompt("Ingresa un número del 1 al 10:"));
  
  if (isNaN(numero) || numero < 1 || numero > 10) { 
    alert("Error: Ingresa un número válido entre 1 y 10"); 
    continue;
  }
  
  console.log(`\nTabla del ${numero}:`);
  
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} × ${i} = ${numero * i}`);
  }
  
  continuar = confirm("¿Deseas ver otra tabla?");
}
console.log("¡Gracias por usar el programa!");