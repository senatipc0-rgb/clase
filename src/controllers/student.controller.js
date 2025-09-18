// src/controllers/student.controller.js
const studentService = require('../services/student.service');

exports.createStudent = async (req, res) => {
  try {
    const student = await studentService.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  const students = await studentService.getAll();
  res.json(students);
};

exports.getById = async (req, res) => {
  const s = await studentService.getById(req.params.id);
  if (!s) return res.status(404).json({ error: 'No encontrado' });
  res.json(s);
};

exports.update = async (req, res) => {
  try {
    const updated = await studentService.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  await studentService.remove(req.params.id);
  res.status(204).end();
};
