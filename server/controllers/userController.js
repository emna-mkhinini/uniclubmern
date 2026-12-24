const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const generateToken = (id, role) => {

    return jwt.sign(
        { id, role },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );

};
const User = require('../models/userModel');
const Event = require('../models/eventModel');
const Profile = require('../models/profileModel');
const Review = require('../models/reviewModel');



// Afficher tous les utilisateurs
const getAllUsers = async (req, res) => {
    try {

        const { role } = req.query;

        let filtre = {};

        if (role) {
            filtre.role = role;
        }

        const users = await User.find(filtre);

        res.status(200).json({
            total: users.length,
            users: users
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Afficher un utilisateur par ID
const getUserById = async (req, res) => {
    try {

        const user = await User.findById(
            req.params.id
        );

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur non trouvé"
            });
        }

        res.status(200).json(user);

    } catch (err) {

        if (err.name === 'CastError') {
            return res.status(400).json({
                message: "Identifiant de ressource invalide (format ObjectId attendu)"
            });
        }

        res.status(500).json({
            message: err.message
        });
    }
};



// Supprimer un utilisateur
const deleteUser = async (req, res) => {
    try {

        const id = req.params.id;

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur non trouvé"
            });
        }

        const event = await Event.findOne({
            participants: id
        });

        const profile = await Profile.findOne({
            user: id
        });

        const review = await Review.findOne({
            user: id
        });

        if (event || profile || review) {
            return res.status(400).json({
                message: "Impossible de supprimer un utilisateur ayant des données associées"
            });
        }

        await User.findByIdAndDelete(id);

        res.status(200).json({
            message: "Utilisateur supprimé avec succès"
        });

    } catch (err) {

        if (err.name === 'CastError') {
            return res.status(400).json({
                message: "Identifiant de ressource invalide (format ObjectId attendu)"
            });
        }

        res.status(500).json({
            message: err.message
        });
    }
};


const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body || {};

        // Vérifier les champs obligatoires
        if (
            typeof name !== 'string' || !name.trim() ||
            typeof email !== 'string' || !email.trim() ||
            typeof password !== 'string' || !password.trim()
        ) {
            return res.status(400).json({
                message: "Nom, email et mot de passe requis"
            });
        }

        // Vérifier la longueur du mot de passe
        if (
            password.length < 6 ||
            Buffer.byteLength(password, 'utf8') > 72
        ) {
            return res.status(400).json({
                message: "Mot de passe : minimum 6 caractères et maximum 72 octets"
            });
        }

        // Vérifier le format de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const emailNormalise = email.trim().toLowerCase();

        if (!emailRegex.test(emailNormalise)) {
            return res.status(400).json({
                message: "L'email est invalide"
            });
        }

        // Vérifier si l'email existe déjà
        const userExists = await User.findOne({
            email: emailNormalise
        });

        if (userExists) {
            return res.status(409).json({
                message: "Cet email est déjà utilisé"
            });
        }

        // Hachage du mot de passe
        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(
            password,
            salt
        );

        // Création de l'utilisateur
        const user = await User.create({
            name,
            email: emailNormalise,
            password: hashedPassword,
            role: 'member'
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role)
        });

    } catch (err) {

        if (err.name === 'ValidationError') {
            return res.status(400).json({
                message: err.message
            });
        }

        if (err.code === 11000) {
            return res.status(409).json({
                message: "Cet email est déjà utilisé"
            });
        }

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};



const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body || {};

        if (
            typeof email !== 'string' || !email.trim() ||
            typeof password !== 'string' || !password
        ) {
            return res.status(400).json({
                message: "Email et mot de passe requis"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user || !user.password) {
            return res.status(401).json({
                message: "Identifiants invalides"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Identifiants invalides"
            });
        }

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role)
        });

    } catch (err) {

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};

const getUserProfile = async (req, res) => {

    try {

        res.status(200).json(req.user);

    } catch (err) {

        res.status(500).json({
            message: "Erreur serveur"
        });

    }
};

const updateUserRole = async (req, res) => {

    try {

        const { role } = req.body || {};

        if (!['member', 'admin'].includes(role)) {

            return res.status(400).json({
                message: "Rôle invalide"
            });
        }

        if (req.params.id === req.user._id.toString()) {

            return res.status(400).json({
                message: "Vous ne pouvez pas modifier votre propre rôle"
            });
        }

        const user = await User.findByIdAndUpdate(

            req.params.id,

            { role: role },

            {
                new: true,
                runValidators: true
            }

        ).select('-password');

        if (!user) {

            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        res.status(200).json({
            message: "Rôle modifié avec succès",
            user: user
        });

    } catch (err) {

        if (err.name === 'CastError') {

            return res.status(400).json({
                message: "Identifiant invalide"
            });
        }

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};

const updatePassword = async (req, res) => {
    try {

        const { oldPassword, newPassword } = req.body || {};

        if (
            typeof oldPassword !== 'string' ||
            typeof newPassword !== 'string' ||
            !oldPassword ||
            newPassword.length < 6 ||
            Buffer.byteLength(newPassword, 'utf8') > 72
        ) {
            return res.status(400).json({
                message: "Mot de passe invalide"
            });
        }

        const user = await User.findById(req.user._id)
            .select('+password');

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        const isMatch = user.password &&
            await bcrypt.compare(
                oldPassword,
                user.password
            );

        if (!isMatch) {
            return res.status(401).json({
                message: "Ancien mot de passe incorrect"
            });
        }

        const salt = await bcrypt.genSalt(10);

        user.password = await bcrypt.hash(
            newPassword,
            salt
        );

        await user.save();

        res.status(200).json({
            message: "Mot de passe modifié avec succès"
        });

    } catch (err) {
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};

const updateUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        // Vérifier les droits
        if (
            user._id.toString() !==
            req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res.status(403).json({
                message: "Action interdite"
            });
        }

        const { name, email } = req.body || {};

        if (name !== undefined) {
            user.name = name;
        }

        if (email !== undefined) {
            user.email = email;
        }

        const updatedUser = await user.save();

        res.status(200).json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role
        });

    } catch (err) {

        if (
            err.name === 'ValidationError' ||
            err.name === 'CastError'
        ) {
            return res.status(400).json({
                message: err.message
            });
        }

        if (err.code === 11000) {
            return res.status(409).json({
                message: "Cet email est déjà utilisé"
            });
        }

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};

// Exportation
module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    getAllUsers,
    getUserById,
    deleteUser,
    updatePassword,
    updateUserRole,
    updateUser
};
