const API = "http://localhost:5000/api";
const value = id => document.getElementById(id).value;

async function send(path, data) {
    const response = await fetch(API + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    alert(response.ok ? "Saved successfully" : "Could not save");
}

async function addBook() {
    await send("/books", { title: value("title"), author: value("author") });
    getBooks();
}

async function getBooks() {
    const response = await fetch(API + "/books");
    const books = await response.json();
    const list = document.getElementById("books");
    list.innerHTML = "";
    books.forEach(b => {
        const item = document.createElement("li");
        item.textContent = b.title + " - " + b.author;
        list.appendChild(item);
    });
}

function sendRequest() {
    send("/requests", { student: value("student"), book: value("book") });
}
