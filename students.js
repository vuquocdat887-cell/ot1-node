const {
  addStudent,
  listStudents,
  findStudentsByClass,
} = require("./studentService");

console.log(listStudents());
console.log(addStudent("Hạnh"));
console.log(listStudents());

module.exports = { addStudent, listStudents, findStudentsByClass };
