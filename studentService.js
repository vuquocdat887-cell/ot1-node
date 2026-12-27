const students = [
  { id: 1, name: "An", className: "A1" },
  { id: 2, name: "Bình", className: "A1" },
  { id: 3, name: "Hạnh", className: "A2" },
];
let nextId = 4;

function addStudent(name) {
  const student = { id: nextId, name };
  nextId++;
  students.push(student);
  return student;
}

function listStudents() {
  return students;
}

function findStudentsByClass(className) {
  return students.filter((student) => {
    return student.className === className;
  });
}

module.exports = { addStudent, listStudents, findStudentsByClass };
