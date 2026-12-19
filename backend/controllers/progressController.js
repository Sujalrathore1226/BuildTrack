
const Progress = require('../models/progress');

const createProgress = async (req, res) => {
    try {
        const { project, title, description, percentage, milestone } = req.body;

        if (!project || !title || percentage == null) {
            return res.status(400).json({ message: 'Required fields missing' });
        }

        const progress = await Progress.create({
            project,
            title,
            description,
            percentage,
            milestone,
            updatedBy: req.user.id
        });

        res.status(201).json({
            message: 'Progress updated successfully',
            progress
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProgress = async (req, res) => {
    try {
        const filter = {};
        if (req.query.project) filter.project = req.query.project;

        const progress = await Progress.find(filter)
            .populate('project', 'name')
            .populate('updatedBy', 'name')
            .sort({ updateDate: -1 });

        res.json({ count: progress.length, progress });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProgress = async (req, res) => {
    try {
        const progress = await Progress.findByIdAndDelete(req.params.id);

        if (!progress) {
            return res.status(404).json({ message: 'Progress record not found' });
        }

        res.json({ message: 'Progress record deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createProgress, getProgress, deleteProgress };
