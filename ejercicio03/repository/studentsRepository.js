let students = [
    {
        id: 1,
        name: "Josue",
        grade: 18,
        age: 22,
        email: "josue@test.com",
        phone: "987654321",
        enrollmentNumber: "2025001",
        course: "Software",
        year: 3,
        subjects: ["Algoritmos"],
        gpa: 3.5,
        status: "Activo",
        admissionDate: "2022-03-01"
    }
];

function getAll() {
    return students;
}

function getById(id) {
    return students.find(s => s.id === id);
}

function create(student) {
    student.id = students.length + 1;
    students.push(student);
    return student;
}

function update(id, updateData) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { ...students[index], ...updateData };
        return students[index];
    }
    return null;
}

function remove(id) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        return students.splice(index, 1)[0];
    }
    return null;
}

// NUEVOS MÉTODOS
function getByStatus(status) {
    return students.filter(s => s.status === status);
}

function getByGpa(minGpa) {
    return students.filter(s => s.gpa >= minGpa);
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    getByStatus,
    getByGpa
};