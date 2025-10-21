// Fonction pour sauvegarder les notes dans le localStorage
function saveNotes(notes) {
    localStorage.setItem('notes', JSON.stringify(notes));
}

// Fonction pour charger les notes depuis le localStorage
function loadNotes() {
    const data = localStorage.getItem('notes');
    return data ? JSON.parse(data) : [];
}