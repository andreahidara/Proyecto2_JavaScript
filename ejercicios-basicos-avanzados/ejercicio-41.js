function rollDice(faces) {
  return Math.floor(Math.random() * faces) + 1;
}

console.log("Lanzar dado de 6 caras:", rollDice(6));
console.log("Lanzar dado de 20 caras:", rollDice(20));
console.log("Lanzar dado de 100 caras:", rollDice(100));
