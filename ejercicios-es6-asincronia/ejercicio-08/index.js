const apiUrl = 'https://thronesapi.com/api/v2/Characters';
const selectEl = document.getElementById('character-list');
const imgEl = document.querySelector('.character-image');

async function getGotCharacters() {
    try {
        const response = await fetch(apiUrl);
        const characters = await response.json();
        
        for (const character of characters) {
            const option = document.createElement('option');
            option.value = character.imageUrl;
            option.textContent = character.fullName;
            selectEl.appendChild(option);
        }
    } catch (error) {
        console.error("Error obteniendo los personajes de GOT:", error);
    }
}

selectEl.addEventListener('change', (event) => {
    const selectedImageUrl = event.target.value;
    
    if (selectedImageUrl) {
        imgEl.src = selectedImageUrl;
        imgEl.style.display = 'block';
    } else {
        imgEl.style.display = 'none';
        imgEl.src = '';
    }
});

getGotCharacters();
