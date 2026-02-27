let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nam" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nam" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];

const listOfOutstandingStudents = (students) => {
  const newStudents = students.filter((students) => {
    return students.score >= 8.0;
  });
  return newStudents;
};

console.log(listOfOutstandingStudents(students));

const checkTheConditions = (students) => {
  const check = students.every((scores) => {
    return scores <= 4.0;
  });
  if (check === true) {
    console.log(`Không có sinh viên yếu - index.js:23`);
  } else {
    console.log(`Có sinh viên yếu - index.js:25`);
  }
};

checkTheConditions(students);

const displayNormalization = (students) => {
  const display = students.map((student) => {
    return `Tên: ${student.name} = Điểm: ${student.score}`;
  });
  return display;
};

console.log(displayNormalization(students));
