const apiUrl = 'https://thronesapi.com/api/v2/Characters';
const selectEl = document.getElementById('character-list');
const imgEl = document.querySelector('.character-image');

// Función asíncrona para obtener y popular los datos
async function getGotCharacters() {
    try {
        const response = await fetch(apiUrl);
        const characters = await response.json();
        
        // Llenar el <select> con los personajes
        for (const character of characters) {
            const option = document.createElement('option');
            // Como valor nos guardamos directamente la url de su imagen
            option.value = character.imageUrl;
            option.textContent = character.fullName;
            selectEl.appendChild(option);
        }
    } catch (error) {
        console.error("Error obteniendo los personajes de GOT:", error);
    }
}

// Escuchar los cambios en el select
selectEl.addEventListener('change', (event) => {
    const selectedImageUrl = event.target.value;
    
    // Si seleccionan un personaje, mostrar imagen
    if (selectedImageUrl) {
        imgEl.src = selectedImageUrl;
        imgEl.style.display = 'block';
    } else {
        // Si vuelven a "Selecciona un personaje..."
        imgEl.style.display = 'none';
        imgEl.src = '';
    }
});

// Iniciamos la petición a la API
getGotCharacters();
