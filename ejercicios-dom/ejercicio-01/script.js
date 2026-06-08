// 1.1 Usa querySelector para mostrar por consola el botón con la clase .showme
const showmeButton = document.querySelector('.showme');
console.log("1.1 Botón:", showmeButton);

// 1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado
const pilladoH1 = document.querySelector('#pillado');
console.log("1.2 H1:", pilladoH1);

// 1.3 Usa querySelector para mostrar por consola todos los p
// Nota: para "todos" usamos querySelectorAll
const allParagraphs = document.querySelectorAll('p');
console.log("1.3 Todos los <p>:", allParagraphs);

// 1.4 Usa querySelector para mostrar por consola todos los elementos con la clase.pokemon
const allPokemons = document.querySelectorAll('.pokemon');
console.log("1.4 Todos los .pokemon:", allPokemons);

// 1.5 Usa querySelector para mostrar por consola todos los elementos con el atributo data-function="testMe".
const allTestMe = document.querySelectorAll('[data-function="testMe"]');
console.log("1.5 Todos los testMe:", allTestMe);

// 1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo data-function="testMe".
const thirdTestMe = document.querySelectorAll('[data-function="testMe"]')[2];
console.log("1.6 Tercer personaje testMe:", thirdTestMe);
