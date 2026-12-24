
const express = require('express');
const router = express.Router();

const profileController = require('../controllers/profileController');

const {
    protect,
    adminOnly
} = require('../middlewares/authMiddleware');

// Créer mon profil
router.post('/', protect, profileController.createProfile);

// Afficher mon profil
router.get('/me', protect, profileController.getMyProfile);

// Afficher tous les profils
router.get('/', protect, adminOnly, profileController.getAllProfiles);

// Modifier mon profil
router.put('/me', protect, profileController.updateProfile);

// Supprimer mon profil
router.delete('/me', protect, profileController.deleteProfile);

module.exports = router;
