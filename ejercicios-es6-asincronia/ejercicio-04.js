// 4.1 Dado el siguiente array, utiliza .filter() para generar un nuevo array con los valores que sean mayor que 18
const ages1 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const adults = ages1.filter(age => age > 18);
console.log("4.1 Mayores de 18:", adults);

// 4.2 Dado el siguiente array, utiliza .filter() para generar un nuevo array con los valores que sean par.
const ages2 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const evens = ages2.filter(age => age % 2 === 0);
console.log("4.2 Pares:", evens);

// 4.3 Dado el siguiente array, utiliza .filter() para generar un nuevo array con los streamers que tengan el gameMorePlayed = 'League of Legends'.
const streamers1 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const lolStreamers = streamers1.filter(s => s.gameMorePlayed === 'League of Legends');
console.log("4.3 LoL Streamers:", lolStreamers);

// 4.4 Dado el siguiente array, utiliza .filter() para generar un nuevo array con los streamers que incluyan el caracter 'u' en su propiedad .name. Recomendamos usar la funcion .includes() para la comprobación.
const streamers2 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const uStreamers = streamers2.filter(s => s.name.toLowerCase().includes('u'));
console.log("4.4 Streamers con 'u':", uStreamers);

// 4.5 utiliza .filter() para generar un nuevo array con los streamers que incluyan el caracter 'Legends' en su propiedad .gameMorePlayed. Recomendamos usar la funcion .includes() para la comprobación.
// Además, pon el valor de la propiedad .gameMorePlayed a MAYUSCULAS cuando .age sea mayor que 35.
const legendsStreamers = streamers2
  .filter(s => s.gameMorePlayed.includes('Legends'))
  .map(s => {
    // Clonamos el objeto para no mutar el original
    const copy = {...s};
    if (copy.age > 35) {
      copy.gameMorePlayed = copy.gameMorePlayed.toUpperCase();
    }
    return copy;
  });
console.log("4.5 Legends Streamers modificados:", legendsStreamers);
