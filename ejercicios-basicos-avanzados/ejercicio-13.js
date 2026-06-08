const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function nameFinder(nameList, nameToFind) {
  const index = nameList.indexOf(nameToFind);
  if (index !== -1) {
    return { exists: true, position: index };
  } else {
    return { exists: false };
  }
}

console.log("Buscando a Logan:", nameFinder(names, 'Logan'));
console.log("Buscando a Superman:", nameFinder(names, 'Superman'));
