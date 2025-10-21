// Récupération des éléments DOM
const form = document.getElementById('note-form');
const titleInput = document.getElementById('note-title');
const descriptionInput = document.getElementById('note-description');
const notesContainer = document.getElementById('notes-container');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const errorMsg = document.getElementById('error-msg');

// Variables d'état
let notes = loadNotes();
let selectedNote = null;

// Initialisation : afficher les notes au chargement
renderNotes(notes, notesContainer, onSelectNote, onDeleteNote);

// Gestion de la soumission du formulaire
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    // Validation du titre
    if (title === '') {
        errorMsg.textContent = 'Le titre est obligatoire.';
        errorMsg.style.display = 'block';
        return;
    }
    errorMsg.style.display = 'none';

    if (selectedNote) {
        // Mode édition
        const index = notes.findIndex(n => n.id === selectedNote.id);
        notes[index].title = title;
        notes[index].description = description;
    } else {
        // Mode création
        const note = {
            id: Date.now(),
            title,
            description
        };
        notes.push(note);
    }

    // Sauvegarde et mise à jour de l'affichage
    saveNotes(notes);
    renderNotes(notes, notesContainer, onSelectNote, onDeleteNote);
    resetForm();
});

// Fonction de sélection d'une note pour édition
function onSelectNote(note) {
    selectedNote = note;
    titleInput.value = note.title;
    descriptionInput.value = note.description;
    formTitle.textContent = 'Éditer la note';
    submitBtn.textContent = 'Mettre à jour';
    submitBtn.classList.remove('btn-primary');
    submitBtn.classList.add('btn-success');
    errorMsg.style.display = 'none';
    
    // Scroll vers le formulaire sur mobile
    if (window.innerWidth < 768) {
        form.scrollIntoView({ behavior: 'smooth' });
    }
}

// Fonction de suppression d'une note
function onDeleteNote(noteId) {
    notes = notes.filter(n => n.id !== noteId);
    
    // Si on supprime la note en cours d'édition, réinitialiser le formulaire
    if (selectedNote && selectedNote.id === noteId) {
        resetForm();
    }
    
    saveNotes(notes);
    renderNotes(notes, notesContainer, onSelectNote, onDeleteNote);
}

// Fonction pour réinitialiser le formulaire
function resetForm() {
    form.reset();
    selectedNote = null;
    formTitle.textContent = 'Créer une note';
    submitBtn.textContent = 'Créer';
    submitBtn.classList.remove('btn-success');
    submitBtn.classList.add('btn-primary');
    errorMsg.style.display = 'none';
}