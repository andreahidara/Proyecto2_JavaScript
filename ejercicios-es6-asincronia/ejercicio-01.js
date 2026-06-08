// 1.1 En base al siguiente javascript, crea variables en base a las propiedades
// del objeto usando object destructuring e imprimelas por consola.
{
  const game = {title: 'The Last of Us 2', gender: ['action', 'zombie', 'survival'], year: 2020};
  const { title, gender, year } = game;
  console.log("1.1 Destructuring de objeto:");
  console.log("Title:", title);
  console.log("Gender:", gender);
  console.log("Year:", year);
  console.log("------------------------");
}

// 1.2 En base al siguiente javascript, usa destructuring para crear 3 variables
// llamadas fruit1, fruit2 y fruit3, con los valores del array.
{
  const fruits = ['Banana', 'Strawberry', 'Orange'];
  const [fruit1, fruit2, fruit3] = fruits;
  console.log("1.2 Destructuring de array:");
  console.log("Fruit 1:", fruit1);
  console.log("Fruit 2:", fruit2);
  console.log("Fruit 3:", fruit3);
  console.log("------------------------");
}

// 1.3 En base al siguiente javascript, usa destructuring para crear 2
// variables igualandolo a la función e imprimiendolo por consola.
{
  const animalFunction = () => {
      return {name: 'Bengal Tiger', race: 'Tiger'} 
  };
  const { name, race } = animalFunction();
  console.log("1.3 Destructuring desde función:");
  console.log("Name:", name);
  console.log("Race:", race);
  console.log("------------------------");
}

// 1.4 En base al siguiente javascript, usa destructuring para crear las
// variables name y itv con sus respectivos valores. Posteriormente crea
// 3 variables usando igualmente el destructuring para cada uno de los años.
{
  const car = {name: 'Mazda 6', itv: [2015, 2011, 2020] }
  const { name, itv } = car;
  const [year1, year2, year3] = itv;
  
  console.log("1.4 Destructuring múltiple (objeto y array):");
  console.log("Car name:", name);
  console.log("ITV array:", itv);
  console.log("ITV Año 1:", year1);
  console.log("ITV Año 2:", year2);
  console.log("ITV Año 3:", year3);
  console.log("------------------------");
}
