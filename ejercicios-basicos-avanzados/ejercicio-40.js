const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

console.log("Índice de Rey:", findArrayIndex(mainCharacters, "Rey"));

function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

// Pasamos una copia para no modificar el original al probar
console.log("Array sin Leia:", removeItem([...mainCharacters], "Leia"));
console.log("Array sin Luke:", removeItem([...mainCharacters], "Luke"));
