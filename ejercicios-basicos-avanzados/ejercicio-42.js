const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, index1, index2) {
  const temp = array[index1];
  array[index1] = array[index2];
  array[index2] = temp;
  return array;
}

console.log("Array original:", fantasticFour);
console.log("Array tras intercambiar posición 0 y 3:", swap([...fantasticFour], 0, 3));
console.log("Array tras intercambiar posición 1 y 2:", swap([...fantasticFour], 1, 2));
