var primerNumero = 7.3;
var segundoNumero = 33;

// operaciones aritméticas
var suma = primerNumero + segundoNumero;
var resta = segundoNumero - primerNumero;
var multiplicacion = primerNumero * segundoNumero;
var division = primerNumero / segundoNumero;
var modulo = segundoNumero % primerNumero;

console.log("La suma es: ", suma.toFixed(3));
console.log("La resta es: ", resta.toFixed(3));
console.log("La multiplicación es: ", parseInt(multiplicacion.toFixed(3))); // parseFloat para convertir a decimal
console.log("La división es: ", division.toFixed(3));
console.log("El módulo es: ", modulo.toFixed(3));  // resto de la división, el toFixed(3) limita a 3 decimales

// operaciones con números negativos
var numeroNegativo = -15.89;
console.log("Número negativo: ", numeroNegativo);
console.log("Valor absoluto: ", Math.abs(numeroNegativo));

var a = 10
var b = 0
console.log(a/b) // Infinity

var a = 0
var b = 0
console.log(a/b) // NaN