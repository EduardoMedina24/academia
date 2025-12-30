const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth.middleware');
const { allowRoles } = require('../middleware/role.middleware');
const Schedule = require('../models/Schedule');

// ADMIN crea
router.post(
  '/',
  verifyToken,
  allowRoles('admin'),
  async (req, res) => {
    const schedule = await Schedule.create(req.body);
    res.json(schedule);
  }
);

// ESTUDIANTE ve su horario
router.get(
  '/my',
  verifyToken,
  allowRoles('estudiante'),
  async (req, res) => {
    const schedules = await Schedule.find({ studentId: req.user.id });
    res.json(schedules);
  }
);

module.exports = router;
