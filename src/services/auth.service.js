// src/services/auth.service.js
const db = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = db.User;

const register = async ({ name, email, password }) => {
  // validaciones básicas
  if (!name || !email || !password) throw new Error('Faltan datos');
  const exists = await User.findOne({ where: { email }});
  if (exists) throw new Error('Email ya registrado');

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  return user;
};

const login = async ({ email, password }) => {
  if (!email || !password) throw new Error('Faltan datos');
  const user = await User.findOne({ where: { email }});
  if (!user) throw new Error('Usuario no encontrado');

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('Contraseña incorrecta');

  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: process.env.TOKEN_EXPIRES_IN || '1h' });
  return token;
};

module.exports = { register, login };
