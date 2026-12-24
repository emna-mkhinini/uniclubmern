
const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },

    telephone: {
        type: String,
        trim: true,
        match: [/^\d{8}$/, "Numéro de 8 chiffres requis"]
    },

    bio: {
        type: String,
        trim: true,
        maxlength: [
            200,
            "La biographie ne peut pas dépasser 200 caractères"
        ]
    },

    specialite: {
        type: String,
        trim: true
    }

}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
