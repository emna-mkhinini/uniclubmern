
const express = require('express');
const router = express.Router();

const reviewController = require('../controllers/reviewController');

const {
    protect
} = require('../middlewares/authMiddleware');

// Consultation publique
router.get(
    '/',
    reviewController.getAllReviews
);

router.get(
    '/:id',
    reviewController.getReviewById
);

// Création d'un avis
router.post(
    '/',
    protect,
    reviewController.createReview
);

// Modification d'un avis
router.put(
    '/:id',
    protect,
    reviewController.updateReview
);

// Suppression d'un avis
router.delete(
    '/:id',
    protect,
    reviewController.deleteReview
);

module.exports = router;
