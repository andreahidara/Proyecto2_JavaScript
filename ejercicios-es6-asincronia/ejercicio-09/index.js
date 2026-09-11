const imgEl = document.querySelector('.random-image');
const nameEl = document.getElementById('pokemon-name');

function getRandomPokemonId() {
    return Math.floor(Math.random() * 151) + 1;
}

async function fetchRandomPokemon() {
    const randomId = getRandomPokemonId();
    const apiUrl = `https://pokeapi.co/api/v2/pokemon/${randomId}`;
    
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        const imageUrl = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
        
        imgEl.src = imageUrl;
        imgEl.style.display = 'block';
        nameEl.textContent = data.name;
        
    } catch (error) {
        console.error("Error obteniendo el Pokémon:", error);
        nameEl.textContent = "Error de conexión";
    }
}

fetchRandomPokemon();
