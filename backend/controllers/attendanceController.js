
const Attendance = require('../models/attendance');

const markAttendance = async (req, res) => {
    try {
        const { worker, project, date, status, remarks } = req.body;

        if (!worker || !project || !date || !status) {
            return res.status(400).json({ message: 'Required fields missing' });
        }

        const attendance = await Attendance.create({
            worker, project, date, status, remarks,
            markedBy: req.user.id
        });

        res.status(201).json({
            message: 'Attendance marked successfully',
            attendance
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Attendance already marked for this worker on this date'
            });
        }
        res.status(500).json({ message: error.message });
    }
};

const getAttendance = async (req, res) => {
    try {
        const filter = {};

        if (req.query.worker) filter.worker = req.query.worker;
        if (req.query.project) filter.project = req.query.project;
        if (req.query.date) {
            const start = new Date(req.query.date);
            const end = new Date(start);
            end.setDate(end.getDate() + 1);
            filter.date = { $gte: start, $lt: end };
        }

        const records = await Attendance.find(filter)
            .populate('worker', 'name phone')
            .populate('project', 'name')
            .sort({ date: -1 });

        res.json({ count: records.length, records });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status, remarks: req.body.remarks },
            { new: true, runValidators: true }
        );

        if (!attendance) return res.status(404).json({ message: 'Attendance not found' });

        res.json({ message: 'Attendance updated successfully', attendance });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findByIdAndDelete(req.params.id);

        if (!attendance) return res.status(404).json({ message: 'Attendance not found' });

        res.json({ message: 'Attendance deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { markAttendance, getAttendance, updateAttendance, deleteAttendance };
