
const student = {
    name: "Alex Mills",
    age: 22,
    enrolled: true,
    courses: ["CPAN-113", "CPAN-111", "CPAN-132"],
    displayInfo: function () {
        return `Student: ${this.name}, Age: ${this.age}`;
    }
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log(student.displayInfo());


const studentJSON = JSON.stringify(student);
console.log("JSON String:", studentJSON);

const convertedBack = JSON.parse(studentJSON);
console.log("Converted Back:", convertedBack);


const { name, courses } = student;
console.log("Destructured Name:", name);
console.log("Destructured Courses:", courses);

const scores = [85, 92, 78, 90];
const [score1, score2] = scores;
console.log("First Two Scores:", score1, score2);


const clonedStudent = { ...student };
clonedStudent.graduationYear = 2026;

console.log("Cloned Student:", clonedStudent);

const newCourses = ["CPAN-212", "CPAN-214"];
const mergedCourses = [...student.courses, ...newCourses];
console.log("Merged Courses:", mergedCourses);


student.addCourse = function (courseName) {
    this.courses.push(courseName);
};

student.totalCourses = function () {
    return this.courses.length;
};

student.addCourse("CPAN-250");
console.log("Updated Courses:", student.courses);
console.log("Total Courses:", student.totalCourses());


const averageScore = scores.reduce((sum, value) => sum + value, 0) / scores.length;
console.log("Average Score:", averageScore);
