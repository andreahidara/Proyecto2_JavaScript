// 2.1 Dado el siguiente array, crea una copia usando spread operators.
const pointsList1 = [32, 54, 21, 64, 75, 43];
const copyPointsList1 = [...pointsList1];
console.log("2.1 Copia array:", copyPointsList1);

// 2.2 Dado el siguiente objeto, crea una copia usando spread operators.
const toy1 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const copyToy1 = {...toy1};
console.log("2.2 Copia objeto:", copyToy1);

// 2.3 Dado los siguientes arrays, crea un nuevo array juntandolos usando spread operatos.
const pointsList2 = [32, 54, 21, 64, 75, 43];
const pointsLis3 = [54,87,99,65,32];
const combinedPoints = [...pointsList2, ...pointsLis3];
console.log("2.3 Arrays combinados:", combinedPoints);

// 2.4 Dado los siguientes objetos. Crea un nuevo objeto fusionando los dos con spread operators.
const toy2 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']};
const combinedToy = {...toy2, ...toyUpdate};
console.log("2.4 Objetos fusionados:", combinedToy);

// 2.5 Dado el siguiente array. Crear una copia de él eliminando la posición 2 pero sin editar el array inicial. De nuevo, usando spread operatos.
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const colorsWithoutPos2 = [...colors.slice(0, 2), ...colors.slice(3)];
console.log("2.5 Copia sin pos 2:", colorsWithoutPos2);
console.log("   Array original:", colors);
