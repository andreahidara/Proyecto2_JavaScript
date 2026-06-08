const imgEl = document.querySelector('.random-image');
const nameEl = document.getElementById('pokemon-name');

// 1. Generar número aleatorio entre 1 y 151 (1ª Generación)
function getRandomPokemonId() {
    return Math.floor(Math.random() * 151) + 1;
}

// 2. Función asíncrona para hacer la petición a la PokeAPI
async function fetchRandomPokemon() {
    const randomId = getRandomPokemonId();
    const apiUrl = `https://pokeapi.co/api/v2/pokemon/${randomId}`;
    
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        // 3. Obtener la imagen. 
        // Usamos la de 'official-artwork' que tiene mejor resolución.
        // Si no la hubiera, hacemos fallback a la normal (front_default).
        const imageUrl = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
        
        // 4. Inyectar los datos en el HTML
        imgEl.src = imageUrl;
        imgEl.style.display = 'block'; // Mostramos la imagen
        nameEl.textContent = data.name; // Inyectamos el nombre
        
    } catch (error) {
        console.error("Error obteniendo el Pokémon:", error);
        nameEl.textContent = "Error de conexión";
    }
}

// Llamar a la función nada más cargar el script
fetchRandomPokemon();
