const books = [
  { id: 1, title: "Node.js cơ bản" },
  { id: 2, title: "Express thực hành" },
];

function listBooks() {
  return books;
}

function findBookById(id) {
  return books.find((book) => book.id === id);
}

module.exports = { listBooks, findBookById };
