
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ['Admin', 'Project Manager', 'Site Engineer', 'Contractor', 'Worker', 'Client'],
        default: 'Worker'
    }

}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;
