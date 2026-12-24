
const mongoose = require('mongoose');

const workshopSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    duration: {
        type: Number,
        required: true,
        min: [1, "La durée minimale est de 1 minute"]
    },

    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model('Workshop', workshopSchema);
