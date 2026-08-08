const studentForm = document.getElementById("studentForm");

if (studentForm) {

    studentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const studentId = document.getElementById("studentId").value;
        const studentName = document.getElementById("studentName").value;
        const course = document.getElementById("course").value;
        const yearLevel = document.getElementById("yearLevel").value;
        const email = document.getElementById("email").value;

        const student = {
            studentId: studentId,
            studentName: studentName,
            course: course,
            yearLevel: yearLevel,
            email: email
        };

        let students = JSON.parse(localStorage.getItem("students")) || [];

        students.push(student);

        localStorage.setItem("students", JSON.stringify(students));

        alert("Student registered successfully!");

        studentForm.reset();
    });
}


const studentTable = document.getElementById("studentTable");

if (studentTable) {

    const students = JSON.parse(localStorage.getItem("students")) || [];

    students.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.studentId}</td>
            <td>${student.studentName}</td>
            <td>${student.course}</td>
            <td>${student.yearLevel}</td>
            <td>${student.email}</td>
        `;

        studentTable.appendChild(row);
    });
}