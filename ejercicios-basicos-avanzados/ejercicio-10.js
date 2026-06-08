const numbers = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
  let sum = 0;
  for (let i = 0; i < numberList.length; i++) {
    sum += numberList[i];
  }
  return numberList.length === 0 ? 0 : sum / numberList.length;
}

console.log("El promedio es:", average(numbers));
