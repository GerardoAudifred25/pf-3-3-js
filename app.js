/**
 * Calculadora básica
 *
 * Permite al usuario realizar operaciones matemáticas
 * mediante ventanas de interacción (prompt). 
 * 
 * Operaciones disponibles:
 * - Suma (+)
 * - Resta (-)
 * - Multiplicación (*)
 * - División (/)
 * - Potencia (**)
 * - Raíz cuadrada (//)
 *
 * Los resultados se muestran en la consola del navegador.
 *
 * @author Gerardo Audifred Rodriguez
 * @version 1.0
 */


const suma = (numeroUno, numeroDos) => (numeroUno + numeroDos);
const resta = (numeroUno, numeroDos) => (numeroUno - numeroDos);
const multiplicacion = (numeroUno, numeroDos) => (numeroUno * numeroDos);
const division = (numeroUno, numeroDos) => (numeroDos == 0 ? alert("No es posible realizar la division") : numeroUno / numeroDos);
const potencia = (numeroUno, numeroDos) => (Math.pow(numeroUno, numeroDos));
const sqrt = (numeroUno) => (Math.sqrt(numeroUno));




function main() {
    let numeroUno;
    let numeroDos;
    let operator = prompt("¿Qué operación deseas realizar? (+, -, *, /, **, //)");


    if (operator === "+" || operator === "-" || operator === "*" || operator === "/" || operator === "**") {
        numeroUno = Number(prompt("Ingresa el primer numero : "));
        numeroDos = Number(prompt("Ingresa el segundo numero : "));
    } else if (operator === "//") {
        numeroUno = Number(prompt("Ingresa el numero : "));
    }

    switch (operator) {
        case "+": console.log(`El resultado de la suma de ${numeroUno} + ${numeroDos} es ${suma(numeroUno, numeroDos)}`); break;
        case "-": console.log(`El resultado de la resta de ${numeroUno} - ${numeroDos} es ${resta(numeroUno, numeroDos)}`); break;
        case "*": console.log(`El resultado de la multiplicacion de ${numeroUno} * ${numeroDos} es ${multiplicacion(numeroUno, numeroDos)}`); break;
        case "/": console.log(`El resultado de la division de ${numeroUno} / ${numeroDos} es ${division(numeroUno, numeroDos)}`); break;
        case "**": console.log(`El resultado de la potencia de ${numeroUno} elevado a ${numeroDos} es ${potencia(numeroUno, numeroDos)}`); break;
        case "//": console.log(`El resultado de la raiz cuadrada de ${numeroUno} es ${sqrt(numeroUno)}`); break;
        default: console.log("Operador aritmetico no valido");
    }

}

main();