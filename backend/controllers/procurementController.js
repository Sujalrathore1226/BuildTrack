
const Procurement = require('../models/procurement');

const createRequest = async (req, res) => {
    try {
        const { materialName, quantity, unit, estimatedCost, supplier, project } = req.body;

        if (!materialName || !quantity || !unit || estimatedCost == null || !supplier || !project) {
            return res.status(400).json({ message: 'Required fields missing' });
        }

        const request = await Procurement.create({
            materialName, quantity, unit, estimatedCost, supplier, project,
            requestedBy: req.user.id
        });

        res.status(201).json({
            message: 'Procurement request created',
            request
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getRequests = async (req, res) => {
    try {
        const requests = await Procurement.find()
            .populate('project', 'name')
            .populate('requestedBy', 'name email')
            .sort({ createdAt: -1 });

        res.json({ count: requests.length, requests });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateRequest = async (req, res) => {
    try {
        const allowed = ['status', 'supplier', 'estimatedCost', 'quantity'];
        const updates = {};

        allowed.forEach(field => {
            if (req.body[field] !== undefined) updates[field] = req.body[field];
        });

        const request = await Procurement.findByIdAndUpdate(
            req.params.id, updates,
            { new: true, runValidators: true }
        );

        if (!request) return res.status(404).json({ message: 'Request not found' });

        res.json({ message: 'Procurement updated successfully', request });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteRequest = async (req, res) => {
    try {
        const request = await Procurement.findByIdAndDelete(req.params.id);

        if (!request) return res.status(404).json({ message: 'Request not found' });

        res.json({ message: 'Procurement request deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createRequest, getRequests, updateRequest, deleteRequest };
