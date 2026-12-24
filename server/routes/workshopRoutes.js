
const express = require('express');
const router = express.Router();

const workshopController = require(
    '../controllers/workshopController'
);

const {
    protect,
    adminOnly
} = require('../middlewares/authMiddleware');

// Consultation publique
router.get(
    '/',
    workshopController.getAllWorkshops
);

router.get(
    '/:id',
    workshopController.getWorkshopById
);

// Création réservée aux administrateurs
router.post(
    '/',
    protect,
    adminOnly,
    workshopController.createWorkshop
);

// Modification réservée aux administrateurs
router.put(
    '/:id',
    protect,
    adminOnly,
    workshopController.updateWorkshop
);

// Suppression réservée aux administrateurs
router.delete(
    '/:id',
    protect,
    adminOnly,
    workshopController.deleteWorkshop
);

module.exports = router;
