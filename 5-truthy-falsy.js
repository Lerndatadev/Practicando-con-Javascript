// --- Parte 1:
// No puedes declarar una constante llamada 'undefined' porque es una propiedad global de JavaScript.

const objeto = {};
const arreglo = [];
const funcion = () => {};
const numero = 42;
const cadena = "Hola";
const booleano = true;
const nulo = null;

// El operador typeof devuelve una cadena con el tipo de dato
// --- Parte 2: Ejemplos de valores Truthy y Falsy ---

console.log("\n--- Valores Falsy (se convierten a false) ---");
// Un valor "falsy" es algo que se evalúa como falso en un contexto booleano.

console.log("Boolean(false):", Boolean(false));       // El booleano false
console.log("Boolean(0):", Boolean(0));               // El número cero
console.log("Boolean(''):", Boolean(""));             // Una cadena de texto vacía
console.log("Boolean(null):", Boolean(null));         // El valor null
console.log("Boolean(undefined):", Boolean(undefined)); // El valor undefined
console.log("Boolean(NaN):", Boolean(NaN));           // Not-a-Number (No es un número)


console.log("\n--- Valores Truthy (se convierten a true) ---");
// Un valor "truthy" es cualquier valor que se evalúa como verdadero. Es decir, cualquier cosa que no sea "falsy".

console.log("Boolean(true):", Boolean(true));         // El booleano true
console.log("Boolean(42):", Boolean(42));             // Cualquier número que no sea cero
console.log("Boolean('Hola'):", Boolean("Hola"));     // Cualquier cadena de texto que no esté vacía
console.log("Boolean([])-arreglo vacio:", Boolean([]));             // Un arreglo vacío es truthy
console.log("Boolean({})-objeto vacio:", Boolean({}));             // Un objeto vacío es truthy
console.log("Boolean(function() {})-funcion vacia:", Boolean(function() {})); // Una función es truthy

// Ejemplo práctico con una condición if
let valor = "Hola"; // Un valor truthy

if (valor) {
  console.log("\nLa variable 'valor' es truthy, por eso ves este mensaje.");
} else {
  console.log("\nLa variable 'valor' es falsy.");
}

valor = 0; // Un valor falsy

if (valor) {
  console.log("La variable 'valor' es truthy.");
} else {
  console.log("La variable 'valor' es falsy, por eso ves este otro mensaje.");
}


console.log( nulo == undefined );  // true
console.log( nulo === undefined );  // false
console.log( nulo == null );  // true
console.log( nulo === null );  // true

console.log( numero == "42" );  // true
console.log( numero === "42" );  // false

console.log( cadena == "Hola" );  // true
console.log( cadena === "Hola" );  // true
console.log( cadena == "hola" );  // false
console.log( cadena === "hola" );  // false

console.log( booleano == 1 );  // true
console.log( booleano === 1 );  // false
console.log( booleano == true );  // true
console.log( booleano === true );  // true

console.log( undefined == false );  // false
console.log( undefined === false );  // false
console.log( undefined == 0 );  // false
console.log( undefined === 0 );  // false
console.log( undefined == "" );  // false
console.log( undefined === "" );  // false

console.log( undefined == "undefined" );  // false
console.log( undefined === "undefined" );  // false
console.log(typeof undefined == "undefined" );  // true
console.log(typeof undefined === "undefined" );  // true

console.log( null == false );  // false
console.log( null === false );  // false
console.log( null == 0 );  // false
console.log( null === 0 );  // false
console.log( null == "" );  // false
console.log( null === "" );  // false



