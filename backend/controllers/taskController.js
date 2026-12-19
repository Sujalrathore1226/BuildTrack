const Task = require('../models/task');

// CREATE TASK
const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            project,
            assignedTo,
            priority,
            dueDate
        } = req.body;

        if (!title || !description || !project || !dueDate) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const task = await Task.create({
            title,
            description,
            project,
            assignedTo,
            priority,
            dueDate,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL TASKS
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate('project', 'name')
            .populate('assignedTo', 'name email')
            .populate('createdBy', 'name');

        res.status(200).json({
            count: tasks.length,
            tasks
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET TASK BY ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate('project', 'name')
            .populate('assignedTo', 'name email');

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({ task });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE TASK
const updateTask = async (req, res) => {
    try {
        const allowedFields = [
            'title',
            'description',
            'assignedTo',
            'priority',
            'status',
            'dueDate'
        ];

        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};