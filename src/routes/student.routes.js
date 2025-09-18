// src/routes/student.routes.js
const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student.controller');
const auth = require('../middleware/auth.middleware');

// Rutas públicas
router.get('/', studentController.getAll);
router.get('/:id', studentController.getById);

// Rutas protegidas
router.post('/', auth, studentController.createStudent);
router.put('/:id', auth, studentController.update);
router.delete('/:id', auth, studentController.remove);

module.exports = router;
