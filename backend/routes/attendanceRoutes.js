
const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');

const {
    markAttendance,
    getAttendance,
    updateAttendance,
    deleteAttendance
} = require('../controllers/attendanceController');

router.post('/', protect, markAttendance);
router.get('/', protect, getAttendance);
router.put('/:id', protect, updateAttendance);
router.delete('/:id', protect, deleteAttendance);

module.exports = router;
