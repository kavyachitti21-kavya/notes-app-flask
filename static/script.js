// Save a note
async function saveNote() {

    const input = document.getElementById("noteInput");

    const text = input.value;

    const response = await fetch("/notes", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            text: text
        })
    });

    const result = await response.json();

    const message = document.getElementById("message");

    if (!response.ok) {
        message.style.color = "red";
        message.textContent = result.error;
        return;
    }

    message.style.color = "green";
    message.textContent = result.message;

    input.value = "";

    loadNotes();
}


// Display all notes
async function loadNotes() {

    const response = await fetch("/notes");

    const notes = await response.json();

    const notesList = document.getElementById("notesList");

    notesList.innerHTML = "";

    notes.forEach(note => {

        const div = document.createElement("div");

        div.className = "note";

        const content = document.createElement("p");
        content.textContent = note.text;

        const date = document.createElement("small");
        date.textContent = note.created_at;

        div.appendChild(content);
        div.appendChild(date);

        notesList.appendChild(div);

    });
}


// Load notes when page opens
loadNotes();