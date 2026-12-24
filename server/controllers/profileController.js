
const Profile = require('../models/profileModel');

// 1. Créer mon profil
const createProfile = async (req, res) => {

    try {

        const { telephone, bio, specialite } = req.body || {};

        const existingProfile = await Profile.findOne({
            user: req.user._id
        });

        if (existingProfile) {
            return res.status(409).json({
                message: "Vous avez déjà un profil"
            });
        }

        const profile = await Profile.create({
            user: req.user._id,
            telephone,
            bio,
            specialite
        });

        res.status(201).json(profile);

    } catch (err) {

        if (err.name === 'ValidationError') {
            return res.status(400).json({
                message: err.message
            });
        }

        if (err.code === 11000) {
            return res.status(409).json({
                message: "Vous avez déjà un profil"
            });
        }

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};


// 2. Afficher mon profil
const getMyProfile = async (req, res) => {

    try {

        const profile = await Profile.findOne({
            user: req.user._id
        }).populate('user', 'name email role');

        if (!profile) {
            return res.status(404).json({
                message: "Profil introuvable"
            });
        }

        res.status(200).json(profile);

    } catch (err) {

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};


// 3. Afficher tous les profils (Admin)
const getAllProfiles = async (req, res) => {

    try {

        const profiles = await Profile.find()
            .populate('user', 'name email role');

        res.status(200).json({
            total: profiles.length,
            profiles: profiles
        });

    } catch (err) {

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};


// 4. Modifier mon profil
const updateProfile = async (req, res) => {

    try {

        const { telephone, bio, specialite } = req.body || {};

        const modifications = {};

        if (telephone !== undefined)
            modifications.telephone = telephone;

        if (bio !== undefined)
            modifications.bio = bio;

        if (specialite !== undefined)
            modifications.specialite = specialite;

        const profile = await Profile.findOneAndUpdate(
            { user: req.user._id },
            modifications,
            {
                new: true,
                runValidators: true
            }
        ).populate('user', 'name email role');

        if (!profile) {
            return res.status(404).json({
                message: "Profil introuvable"
            });
        }

        res.status(200).json(profile);

    } catch (err) {

        if (err.name === 'ValidationError') {
            return res.status(400).json({
                message: err.message
            });
        }

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};


// 5. Supprimer mon profil
const deleteProfile = async (req, res) => {

    try {

        const profile = await Profile.findOneAndDelete({
            user: req.user._id
        });

        if (!profile) {
            return res.status(404).json({
                message: "Profil introuvable"
            });
        }

        res.status(200).json({
            message: "Profil supprimé avec succès"
        });

    } catch (err) {

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};


module.exports = {
    createProfile,
    getMyProfile,
    getAllProfiles,
    updateProfile,
    deleteProfile
};
