
const Project = require('../models/project');

// CREATE PROJECT
const createProject = async (req, res) => {
    try {
        const {
            name,
            description,
            location,
            startDate,
            endDate,
            budget
        } = req.body;

        if (!name || !description || !location ||
            !startDate || !endDate || budget == null) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                message: "End date cannot be before start date"
            });
        }

        if (!Number.isFinite(Number(budget)) || Number(budget) < 0) {
            return res.status(400).json({
                message: "Invalid budget"
            });
        }

        const project = await Project.create({
            name,
            description,
            location,
            startDate,
            endDate,
            budget,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Project created successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL PROJECTS
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .populate('createdBy', 'name email');

        res.status(200).json({
            count: projects.length,
            projects
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET SINGLE PROJECT
const getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate('createdBy', 'name email');

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({ project });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE PROJECT
const updateProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE PROJECT
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};
