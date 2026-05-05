const resultsArea = document.getElementById('resultsArea');
const searchInput = document.getElementById('searchInput');
const filterCards = document.querySelectorAll('.filter-card');

let filters = {
    name: '',
    species: '',
    status: ''
};

async function fetchCharacters() {
    resultsArea.innerHTML = '<p>Searching dimensions...</p>';

    let query = `name=${filters.name}`;
    if (filters.species) query += `&species=${filters.species}`;
    if (filters.status) query += `&status=${filters.status}`;

    try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/?${query}`);
        const data = await response.json();

        if (data.results) {
            renderResults(data.results);
        } else {
            resultsArea.innerHTML = '<p>Nothing found in this reality.</p>';
        }
    } catch (err) {
        resultsArea.innerHTML = '<p>Portal error!</p>';
    }
}

function renderResults(list) {
    resultsArea.innerHTML = '';
    list.forEach(char => {
        const div = document.createElement('div');
        div.className = 'char-card';
        div.innerHTML = `
            <img src="${char.image}">
            <h3>${char.name}</h3>
            <p style="font-size: 0.7rem; color: #5e8031; padding-bottom: 10px;">
                ${char.species} | ${char.status}
            </p>
        `;
        resultsArea.appendChild(div);
    });
}


filterCards.forEach(card => {
    card.addEventListener('click', () => {
        const type = card.getAttribute('data-type');
        const value = card.getAttribute('data-value');

        if (type === 'all') {
            filters.species = '';
            filters.status = '';
            filterCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        } else {
        
            if (filters[type] === value) {
                filters[type] = '';
                card.classList.remove('active');
            } else {
             
                document.querySelectorAll(`.filter-card[data-type="${type}"]`)
                    .forEach(c => c.classList.remove('active'));
                
                filters[type] = value;
                card.classList.add('active');
                
                document.querySelector('[data-type="all"]').classList.remove('active');
            }
        }
        fetchCharacters();
    });
});


searchInput.addEventListener('input', (e) => {
    filters.name = e.target.value;
    fetchCharacters();
});

fetchCharacters();