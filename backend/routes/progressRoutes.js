
const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');

const {
    createProgress,
    getProgress,
    deleteProgress
} = require('../controllers/progressController');

router.post('/', protect, createProgress);
router.get('/', protect, getProgress);
router.delete('/:id', protect, deleteProgress);

module.exports = router;
