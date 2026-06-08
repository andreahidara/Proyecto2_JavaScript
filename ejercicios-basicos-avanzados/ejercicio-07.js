function greaterNumber(numberOne, numberTwo) {
  if (numberOne > numberTwo) {
    console.log(numberOne);
  } else {
    console.log(numberTwo);
  }
}

// Casos de prueba
console.log("Probando con 5 y 10:");
greaterNumber(5, 10);

console.log("Probando con 20 y 3:");
greaterNumber(20, 3);

console.log("Probando con 7 y 7:");
greaterNumber(7, 7);
