showNotes();

document.getElementById("addBtn").addEventListener("click", function () {
    let text = document.getElementById("noteText").value;

    if (text.trim() === "") {
        alert("Note cannot be empty!");
        return;
    }

    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(text);
    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("noteText").value = "";
    showNotes();
});

function showNotes() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    let html = "";

    notes.forEach((note, index) => {
        html += `
            <div class="note">
                <button onclick="deleteNote(${index})">X</button>
                <p>${note}</p>
            </div>
        `;
    });

    document.getElementById("notes").innerHTML = html;
}

function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    showNotes();
}

document.getElementById("search").addEventListener("input", function () {
    let query = this.value.toLowerCase();
    let notes = document.querySelectorAll(".note");

    notes.forEach(note => {
        let text = note.innerText.toLowerCase();
        note.style.display = text.includes(query) ? "block" : "none";
    });
});
