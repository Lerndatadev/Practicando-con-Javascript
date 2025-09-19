// Conversión Implicita.

let edad = 33;
let edadTexto = "33a";

console.log( edad.toString() + edadTexto ); 


// Conversión Explícita.

console.log( edad + Number(edadTexto) ); 
console.log( String(edad) + edadTexto ); 