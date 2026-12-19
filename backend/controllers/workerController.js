const Worker = require('../models/worker');

// CREATE WORKER
const createWorker = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            skills,
            dailyWage,
            project
        } = req.body;

        if (!name || !phone || dailyWage == null || !project) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const worker = await Worker.create({
            name,
            email,
            phone,
            skills,
            dailyWage,
            project
        });

        res.status(201).json({
            message: "Worker added successfully",
            worker
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL WORKERS
const getWorkers = async (req, res) => {
    try {
        const workers = await Worker.find()
            .populate('project', 'name');

        res.status(200).json({
            count: workers.length,
            workers
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET SINGLE WORKER
const getWorkerById = async (req, res) => {
    try {
        const worker = await Worker.findById(req.params.id)
            .populate('project', 'name');

        if (!worker) {
            return res.status(404).json({
                message: "Worker not found"
            });
        }

        res.status(200).json({ worker });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE WORKER
const updateWorker = async (req, res) => {
    try {
        const allowedFields = [
            'name',
            'email',
            'phone',
            'skills',
            'dailyWage',
            'project',
            'availability'
        ];

        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const worker = await Worker.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!worker) {
            return res.status(404).json({
                message: "Worker not found"
            });
        }

        res.status(200).json({
            message: "Worker updated successfully",
            worker
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE WORKER
const deleteWorker = async (req, res) => {
    try {
        const worker = await Worker.findByIdAndDelete(req.params.id);

        if (!worker) {
            return res.status(404).json({
                message: "Worker not found"
            });
        }

        res.status(200).json({
            message: "Worker deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createWorker,
    getWorkers,
    getWorkerById,
    updateWorker,
    deleteWorker
};