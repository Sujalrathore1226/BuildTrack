
const Material = require('../models/material');

const createMaterial = async (req, res) => {
    try {
        const { name, category, quantity, unit, unitPrice, project, supplier } = req.body;

        if (!name || quantity == null || !unit || unitPrice == null || !project) {
            return res.status(400).json({ message: 'Required fields missing' });
        }

        const material = await Material.create({
            name, category, quantity, unit, unitPrice,
            project, supplier,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: 'Material added successfully',
            material
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMaterials = async (req, res) => {
    try {
        const materials = await Material.find()
            .populate('project', 'name');

        res.status(200).json({
            count: materials.length,
            materials
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateMaterial = async (req, res) => {
    try {
        const allowed = ['name', 'category', 'quantity', 'unit', 'unitPrice', 'supplier'];
        const updates = {};

        allowed.forEach(field => {
            if (req.body[field] !== undefined) updates[field] = req.body[field];
        });

        const material = await Material.findByIdAndUpdate(
            req.params.id, updates,
            { new: true, runValidators: true }
        );

        if (!material) return res.status(404).json({ message: 'Material not found' });

        res.json({ message: 'Material updated successfully', material });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteMaterial = async (req, res) => {
    try {
        const material = await Material.findByIdAndDelete(req.params.id);

        if (!material) return res.status(404).json({ message: 'Material not found' });

        res.json({ message: 'Material deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createMaterial, getMaterials, updateMaterial, deleteMaterial };
