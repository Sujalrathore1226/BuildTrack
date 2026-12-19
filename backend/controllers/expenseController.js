
const Expense = require('../models/expense');

const createExpense = async (req, res) => {
    try {
        const { title, category, amount, description, date, project } = req.body;

        if (!title || amount == null || !project) {
            return res.status(400).json({ message: 'Required fields missing' });
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) < 0) {
            return res.status(400).json({ message: 'Invalid expense amount' });
        }

        const expense = await Expense.create({
            title, category, amount, description, date, project,
            recordedBy: req.user.id
        });

        res.status(201).json({
            message: 'Expense recorded successfully',
            expense
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getExpenses = async (req, res) => {
    try {
        const filter = {};
        if (req.query.project) filter.project = req.query.project;

        const expenses = await Expense.find(filter)
            .populate('project', 'name')
            .populate('recordedBy', 'name')
            .sort({ date: -1 });

        res.json({ count: expenses.length, expenses });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateExpense = async (req, res) => {
    try {
        const allowed = ['title', 'category', 'amount', 'description', 'date'];
        const updates = {};

        allowed.forEach(field => {
            if (req.body[field] !== undefined) updates[field] = req.body[field];
        });

        const expense = await Expense.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!expense) return res.status(404).json({ message: 'Expense not found' });

        res.json({ message: 'Expense updated successfully', expense });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);

        if (!expense) return res.status(404).json({ message: 'Expense not found' });

        res.json({ message: 'Expense deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createExpense, getExpenses, updateExpense, deleteExpense };
