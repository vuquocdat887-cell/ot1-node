// const { listBooks, findBookById } = require("./bookService");

// console.log(listBooks());
// console.log(findBookById(2));
// console.log(findBookById(99));

const http = require("node:http");
const { readFile } = require("node:fs/promises");
const { listCourses, addCourse } = require("./courseService");

const { listBooks } = require("./bookService");
const { listProducts, totalPrice, getStockStats } = require("./products");
const { listStudents, findStudentsByClass } = require("./students");

console.log(
  totalPrice(listProducts()),
  findStudentsByClass("A1"),
  listCourses(),
);

const server = http.createServer(async (req, res) => {
  console.log(req.method, req.url);

  if (req.method === "GET" && req.url === "/books") {
    const books = listBooks();
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(books));
    return;
  }

  if (req.method === "GET" && req.url === "/products") {
    const products = listProducts();
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(products));
    return;
  }

  if (req.method === "GET" && req.url === "/students/count") {
    const students = listStudents();
    const response = { count: students.length };
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(response));
    return;
  }

  if (req.method === "GET" && req.url === "/books-file") {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    try {
      const content = await readFile("./books.json", "utf8");
      res.statusCode = 200;
      res.end(content);
    } catch {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: "Không đọc được file sách" }));
    }
    return;
  }

  if (req.method === "GET" && req.url === "/courses") {
    const courses = listCourses();

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(courses));
    return;
  }

  if (req.method === "GET" && req.url === "/products/stock") {
    const stats = getStockStats(listProducts());

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(stats));
    return;
  }

  if (req.method === "GET" && req.url === "/classes-file") {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    try {
      const content = await readFile("./classes.json", "utf8");

      res.statusCode = 200;
      res.end(content);
    } catch (error) {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: "Không đọc được file danh mục lớp" }));
    }
    return;
  }

  res.statusCode = 404;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(3000, () => {
  console.log("Server đang nghe ở cổng 3000");
});
