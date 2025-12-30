const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');

mongoose.connect(process.env.MONGO_URI);

const createAdmin = async () => {
  const exists = await User.findOne({ role: 'admin' });
  if (exists) {
    console.log('Admin ya existe');
    process.exit();
  }

  const passwordHash = await bcrypt.hash('admin123', 10);

  await User.create({
    name: 'Administrador',
    email: 'admin@academusoft.com',
    password: passwordHash,
    role: 'admin'
  });

  console.log('Admin creado correctamente');
  process.exit();
};

createAdmin();
