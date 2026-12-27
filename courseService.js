const courses = [{ id: 1, title: "HTML" }];

let nextId = 2;

function listCourses() {
  return courses;
}

function addCourse(title) {
  const course = {
    id: nextId,
    title: title,
  };

  courses.push(course);
  nextId++;

  return course;
}

module.exports = {
  listCourses,
  addCourse,
};
