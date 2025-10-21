// Fonction pour créer une carte de note
function createNoteCard(note, onSelect, onDelete) {
    const card = document.createElement('div');
    card.className = 'col-12 mb-3';
    card.innerHTML = `
        <div class="card">
            <div class="card-body">
                <h5 class="card-title">${escapeHtml(note.title)}</h5>
                <p class="card-text">${escapeHtml(note.description)}</p>
                <button class="btn btn-danger" aria-label="Supprimer">×</button>
            </div>
        </div>
    `;
    
    const cardElement = card.querySelector('.card');
    cardElement.addEventListener('click', () => onSelect(note));
    
    const deleteBtn = card.querySelector('button');
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (confirm('Voulez-vous vraiment supprimer cette note ?')) {
            onDelete(note.id);
        }
    });
    
    return card;
}

// Fonction pour échapper le HTML (sécurité XSS)
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Fonction pour afficher toutes les notes
function renderNotes(notes, container, onSelect, onDelete) {
    container.innerHTML = '';
    
    if (notes.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p>Aucune note pour le moment.<br>Créez votre première note !</p>
                </div>
            </div>
        `;
        return;
    }
    
    notes.forEach(note => {
        const card = createNoteCard(note, onSelect, onDelete);
        container.appendChild(card);
    });
}