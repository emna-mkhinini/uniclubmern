
const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

const {
    protect,
    adminOnly
} = require('../middlewares/authMiddleware');

// Routes publiques
router.post('/register', userController.registerUser);

router.post('/login', userController.loginUser);


// Routes privées
router.get(
    '/profile',
    protect,
    userController.getUserProfile
);

router.put(
    '/update-password',
    protect,
    userController.updatePassword
);


// Routes administrateur
router.get(
    '/',
    protect,
    adminOnly,
    userController.getAllUsers
);

router.put(
    '/:id/role',
    protect,
    adminOnly,
    userController.updateUserRole
);

router.get(
    '/:id',
    protect,
    adminOnly,
    userController.getUserById
);


// Modification : propriétaire ou admin
router.put(
    '/:id',
    protect,
    userController.updateUser
);


// Suppression : admin
router.delete(
    '/:id',
    protect,
    adminOnly,
    userController.deleteUser
);

module.exports = router;
