// src/services/student.service.js
const db = require('../models');
const Student = db.Student;

const create = async (data) => {
  // validaciones: por ejemplo dni y name requeridos
  if (!data.dni || !data.name) throw new Error('DNI y nombre son requeridos');
  // evitar duplicados por dni
  const exists = await Student.findOne({ where: { dni: data.dni }});
  if (exists) throw new Error('Alumno con ese DNI ya existe');
  return await Student.create(data);
};

const getAll = async () => Student.findAll({ order: [['createdAt','DESC']] });

const getById = async (id) => Student.findByPk(id);

const update = async (id, data) => {
  const student = await Student.findByPk(id);
  if (!student) throw new Error('No existe');
  await student.update(data);
  return student;
};

const remove = async (id) => {
  const student = await Student.findByPk(id);
  if (!student) return;
  await student.destroy();
};

module.exports = { create, getAll, getById, update, remove };
