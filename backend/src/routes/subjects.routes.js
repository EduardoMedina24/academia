const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth.middleware');
const { allowRoles } = require('../middleware/role.middleware');
const Subject = require('../models/Subject');

// ADMIN crea
router.post(
  '/',
  verifyToken,
  allowRoles('admin'),
  async (req, res) => {
    const subject = await Subject.create(req.body);
    res.json(subject);
  }
);

// DOCENTE ve lo suyo
router.get(
  '/my',
  verifyToken,
  allowRoles('docente'),
  async (req, res) => {
    const subjects = await Subject.find({ docenteId: req.user.id });
    res.json(subjects);
  }
);

module.exports = router;
