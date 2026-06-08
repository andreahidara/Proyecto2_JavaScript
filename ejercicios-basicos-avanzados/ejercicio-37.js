const movies = [
  {
    title: "Bracula: Condemor II",
    duration: 192,
    categories: ["comedia", "aventura"],
  },
  {
    title: "Spider-Man: No Way Home",
    duration: 122,
    categories: ["aventura", "acción"],
  },
  {
    title: "The Voices",
    duration: 223,
    categories: ["comedia", "thriller"],
  },
  {
    title: "Shrek",
    duration: 111,
    categories: ["comedia", "aventura", "animación"],
  },
];

const uniqueCategories = [];

for (const movie of movies) {
  for (const cat of movie.categories) {
    if (!uniqueCategories.includes(cat)) {
      uniqueCategories.push(cat);
    }
  }
}

console.log("Categorías únicas:", uniqueCategories);
