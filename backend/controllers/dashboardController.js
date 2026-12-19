
const Project = require('../models/project');
const Task = require('../models/task');
const Worker = require('../models/worker');
const Material = require('../models/material');
const Expense = require('../models/expense');
const Attendance = require('../models/attendance');

const getDashboardStats = async (req, res) => {
    try {
        const [
            totalProjects,
            ongoingProjects,
            completedProjects,
            totalTasks,
            pendingTasks,
            completedTasks,
            totalWorkers,
            totalMaterials,
            totalExpenses,
            attendanceToday
        ] = await Promise.all([
            Project.countDocuments(),
            Project.countDocuments({ status: 'Ongoing' }),
            Project.countDocuments({ status: 'Completed' }),
            Task.countDocuments(),
            Task.countDocuments({ status: 'Pending' }),
            Task.countDocuments({ status: 'Completed' }),
            Worker.countDocuments(),
            Material.countDocuments(),
            Expense.aggregate([
                { $group: { _id: null, total: { $sum: '$amount' } } }
            ]),
            Attendance.countDocuments({
                date: {
                    $gte: new Date(new Date().setHours(0, 0, 0, 0)),
                    $lt: new Date(new Date().setHours(24, 0, 0, 0))
                },
                status: 'Present'
            })
        ]);

        res.status(200).json({
            message: 'Dashboard data fetched successfully',
            stats: {
                totalProjects,
                ongoingProjects,
                completedProjects,
                totalTasks,
                pendingTasks,
                completedTasks,
                totalWorkers,
                totalMaterials,
                totalExpenses: totalExpenses[0]?.total || 0,
                attendanceToday
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDashboardStats };
