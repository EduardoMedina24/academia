const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/auth.middleware');


const User = require('../models/User');
const Subject = require('../models/Subject');

router.get(
    '/stats',
    verifyToken,
    requireRole('admin'),
    async (req, res) => {
        try {
            const totalUsers = await User.countDocuments();
            const totalSubjects = await Subject.countDocuments();
            const totalTeachers = await User.countDocuments({ role: 'docente' });
            const totalStudents = await User.countDocuments({ role: 'estudiante' });

            res.json({
                totalUsers,
                totalSubjects,
                totalTeachers,
                totalStudents
            });
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener estadísticas' });
        }
    }
);

module.exports = router;
