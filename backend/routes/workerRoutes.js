const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    createWorker,
    getWorkers,
    getWorkerById,
    updateWorker,
    deleteWorker
} = require('../controllers/workerController');

router.post('/', protect, createWorker);
router.get('/', protect, getWorkers);
router.get('/:id', protect, getWorkerById);
router.put('/:id', protect, updateWorker);
router.delete('/:id', protect, deleteWorker);

module.exports = router;