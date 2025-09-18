// src/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./models'); // index.js que exporta sequelize y modelos
const authRoutes = require('./routes/auth.routes');
const studentRoutes = require('./routes/student.routes');

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

// Conexión a DB y arranque
const PORT = process.env.PORT || 3000;
db.sequelize.authenticate()
  .then(()=> {
    console.log('Conectado a BD');
    // No hacemos sync() porque usamos migraciones; solo iniciamos servidor:
    app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('Error conectando a BD', err);
    process.exit(1);
  });
