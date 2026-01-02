const express = require('express');
const router = express.Router();

// In-memory dummy data
let students = [];

// 🔹 CREATE (POST)
router.post('/', (req, res) => {
  const student = {
    id: Date.now(),
    name: req.body.name,
    dept: req.body.dept,
    year: req.body.year
  };
  students.push(student);
  res.status(201).json(student);
});

// 🔹 READ ALL (GET)
router.get('/', (req, res) => {
  res.json(students);
});

// 🔹 READ ONE (GET)
router.get('/:id', (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json(student);
});

// 🔹 SINGLE CHANGE (name only) (PUT)
router.put('/:id/name', (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  student.name = req.body.name;
  res.json(student);
});

// 🔹 MULTI CHANGE (name, dept, year) (PUT)
router.put('/:id', (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  student.name = req.body.name;
  student.dept = req.body.dept;
  student.year = req.body.year;
  res.json(student);
});

// 🔹 DELETE (DELETE)
router.delete('/:id', (req, res) => {
  const index = students.findIndex(s => s.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }
  students.splice(index, 1);
  res.json({ message: "Student deleted successfully" });
});



module.exports = router;