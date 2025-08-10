class Notes {
  constructor(content) {
    this.content = content;
    this.id = Date.now();
  }
}

class NoteApp {
  constructor(inputElement, containerElement) {
    this.inputElement = inputElement;
    this.containerElement = containerElement;
    this.notes = [];
  }

  addNote(content) {
    let note = new Notes(content);
    this.notes.push(note);
    this.#renderNotes();
  }

  deleteNote(id) {
    this.notes = this.notes.filter((note) => note.id !== id);
  }

  #renderNotes() {
    this.containerElement.innerHTML = "";
    this.notes.forEach((note) => {
      const p = document.createElement("p");
      p.classList.add("note");
      p.textContent = note.content;
      this.containerElement.appendChild(p);

      // add delete functionaliy
      p.addEventListener("dblclick", () => {
        this.deleteNote(note.id);
        this.#renderNotes();
      });
    });
  }
}

const noteInput = document.getElementById("noteInput");
const notesContainer = document.getElementById("notesContainer");

const noteApp = new NoteApp(noteInput, notesContainer);

document.getElementById("saveNote").addEventListener("click", () => {
  const content = noteInput.value.trim();
  if (content) {
    noteApp.addNote(content);
    noteInput.value = "";
  }
});
