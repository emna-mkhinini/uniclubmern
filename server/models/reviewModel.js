
const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({

    rating: {
        type: Number,
        required: true,
        min: [1, "La note minimale est 1"],
        max: [5, "La note maximale est 5"],
        enum: [1, 2, 3, 4, 5]
    },

    comment: {
        type: String,
        required: true,
        trim: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    }

}, { timestamps: true });

reviewSchema.index(
    { user: 1, event: 1 },
    { unique: true }
);

module.exports = mongoose.model('Review', reviewSchema);
