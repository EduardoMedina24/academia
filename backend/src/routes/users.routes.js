const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth.middleware');
const { allowRoles } = require('../middleware/role.middleware');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
// SOLO ADMIN
router.get(
  '/',
  verifyToken,
  allowRoles('admin'),
  async (req, res) => {
    const users = await User.find().select('-password');
    res.json(users);
  }
);
// ==========================
// CREAR USUARIO (ADMIN)
// ==========================
router.post(
  '/',
  verifyToken,
  allowRoles('admin'),
  async (req, res) => {
    const { name, email, role } = req.body;

    // contraseña temporal
    const tempPassword = 'Temp1234';

    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      mustChangePassword: true
    });

    res.json({
      message: 'Usuario creado correctamente',
      tempPassword
    });
  }
);
// EDITAR (admin)
router.put('/:id', verifyToken, allowRoles('admin'), async (req, res) => {
  const { name, email, role } = req.body;

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { name, email, role },
    { new: true }
  );

  res.json(user);
});

// ELIMINAR (admin)
router.delete('/:id', verifyToken, allowRoles('admin'), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Usuario eliminado' });
});

module.exports = router;


