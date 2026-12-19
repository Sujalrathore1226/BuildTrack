
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    startDate: {
        type: Date,
        required: true
    },

    endDate: {
        type: Date,
        required: true
    },

    budget: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ['Planning', 'Ongoing', 'Completed', 'On Hold'],
        default: 'Planning'
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, { timestamps: true });

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;
