
const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: String,
    percentage: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    milestone: {
        type: String,
        default: 'General Update'
    },
    updateDate: {
        type: Date,
        default: Date.now
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Progress', progressSchema);
