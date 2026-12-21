
// =====================================
// STUDENT RECORD EXPLORER
// JavaScript Experiment Lab
// =====================================

// 1. ARRAYS AND OBJECTS

const sampleStudents = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Meena", subject: "Physics", mark: 76 },
    { id: 4, name: "Arun", subject: "Chemistry", mark: 65 }
];

let students = sampleStudents.map(student => ({ ...student }));
let nextId = 5;

// 2. FUNCTIONS

function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs practice";
}

function calculateAverage() {
    if (students.length === 0) return 0;

    const total = students.reduce(
        (sum, student) => sum + student.mark, 0
    );

    return (total / students.length).toFixed(2);
}

function findHighestMark() {
    if (students.length === 0) return 0;

    return Math.max(...students.map(student => student.mark));
}

// 3. DISPLAY STUDENT RECORDS

function displayStudents(records = students) {
    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    records.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.subject,
            student.mark,
            getGrade(student.mark)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    if (records.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No student records found.";
        cell.style.textAlign = "center";

        row.appendChild(cell);
        table.appendChild(row);
    }
}

// 4. UPDATE SUMMARY STATISTICS

function updateStatistics() {
    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("averageMark").textContent =
        calculateAverage();

    document.getElementById("highestMark").textContent =
        findHighestMark();
}

// 5. ADD STUDENT

document.getElementById("studentForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const mark = Number(document.getElementById("mark").value);

    if (!name || !subject || !Number.isFinite(mark) ||
        mark < 0 || mark > 100) {
        showMessage("Enter valid student details and marks.", true);
        return;
    }

    const newStudent = {
        id: nextId++,
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(newStudent);

    document.getElementById("studentForm").reset();

    refreshView();
    showMessage("Student added successfully!");
});

// 6. DELETE STUDENT

function deleteStudent(id) {
    students = students.filter(student => student.id !== id);

    refreshView();
    showMessage("Student record deleted.");
}

// 7. SEARCH USING STRING METHODS

document.getElementById("searchInput").addEventListener("input", event => {
    const searchText = event.target.value.trim().toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.subject.toLowerCase().includes(searchText)
    );

    displayStudents(filteredStudents);
});

// 8. EXPORT RECORDS AS JSON

document.getElementById("exportBtn").addEventListener("click", () => {
    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "student-records.json";
    link.click();

    URL.revokeObjectURL(url);

    showMessage("Student records exported successfully!");
});

// 9. IMPORT RECORDS FROM JSON FILE

document.getElementById("importFile").addEventListener("change", async event => {
    const file = event.target.files[0];

    if (!file) return;

    try {
        if (file.size > 2 * 1024 * 1024) {
            throw new Error("File size must be below 2 MB.");
        }

        const text = await file.text();
        const records = JSON.parse(text);

        if (!Array.isArray(records)) {
            throw new Error("Invalid JSON format.");
        }

        const validRecords = records.every(student =>
            student &&
            Number.isSafeInteger(student.id) &&
            student.id > 0 &&
            typeof student.name === "string" &&
            student.name.trim().length > 0 &&
            typeof student.subject === "string" &&
            student.subject.trim().length > 0 &&
            typeof student.mark === "number" &&
            Number.isFinite(student.mark) &&
            student.mark >= 0 &&
            student.mark <= 100
        );

        const uniqueIds = new Set(records.map(student => student.id));

        if (!validRecords || uniqueIds.size !== records.length) {
            throw new Error("Student records contain invalid or duplicate data.");
        }

        students = records.map(student => ({
            id: student.id,
            name: student.name.trim(),
            subject: student.subject.trim(),
            mark: student.mark
        }));

        nextId = students.reduce(
            (max, student) => Math.max(max, student.id), 0
        ) + 1;

        refreshView();
        showMessage("Student records imported successfully!");

    } catch (error) {
        showMessage(error.message || "Unable to import file.", true);
    } finally {
        event.target.value = "";
    }
});

// 10. RESET SAMPLE DATA

document.getElementById("resetBtn").addEventListener("click", () => {
    students = sampleStudents.map(student => ({ ...student }));
    nextId = 5;

    document.getElementById("searchInput").value = "";

    refreshView();
    showMessage("Sample data restored successfully!");
});

// 11. REFRESH APPLICATION

function refreshView() {
    displayStudents();
    updateStatistics();
}

// 12. DISPLAY MESSAGES

function showMessage(message, isError = false) {
    const messageElement = document.getElementById("message");

    messageElement.textContent = message;
    messageElement.style.color = isError ? "#d44747" : "#26875b";
}

// INITIALIZE APPLICATION

refreshView();
