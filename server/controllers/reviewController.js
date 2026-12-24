
const Review = require('../models/reviewModel');
const Event = require('../models/eventModel');

// 1. Afficher tous les avis
const getAllReviews = async (req, res) => {

    try {

        const { eventId } = req.query;

        let filtre = {};

        if (eventId) {
            filtre.event = eventId;
        }

        const reviews = await Review.find(filtre)
            .populate('user', 'name')
            .populate('event', 'title date');

        res.status(200).json({
            total: reviews.length,
            reviews: reviews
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


// 2. Afficher un avis par ID
const getReviewById = async (req, res) => {

    try {

        const review = await Review.findById(req.params.id)
            .populate('user', 'name')
            .populate('event', 'title date');

        if (!review) {
            return res.status(404).json({
                message: "Avis introuvable"
            });
        }

        res.status(200).json(review);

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


// 3. Créer un avis
const createReview = async (req, res) => {

    try {

        const { rating, comment, eventId } = req.body || {};

        if (
            rating === undefined ||
            !comment ||
            !eventId
        ) {
            return res.status(400).json({
                message: "Tous les champs sont obligatoires"
            });
        }

        // Vérifier l'existence de l'événement
        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: "Événement introuvable"
            });
        }

        // Vérifier la participation du membre
        const isParticipant = event.participants.some(
            participant =>
                participant.toString() ===
                req.user._id.toString()
        );

        if (!isParticipant) {
            return res.status(403).json({
                message: "Vous devez participer à cet événement"
            });
        }

        // Vérifier si un avis existe déjà
        const existingReview = await Review.findOne({
            user: req.user._id,
            event: eventId
        });

        if (existingReview) {
            return res.status(409).json({
                message: "Vous avez déjà donné votre avis"
            });
        }

        // Créer l'avis
        const review = await Review.create({
            rating,
            comment,
            user: req.user._id,
            event: eventId
        });

        await review.populate('user', 'name');
        await review.populate('event', 'title date');

        res.status(201).json(review);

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
                message: "Vous avez déjà donné votre avis"
            });
        }

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};


// 4. Modifier un avis
const updateReview = async (req, res) => {

    try {

        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                message: "Avis introuvable"
            });
        }

        // Vérifier les droits de propriété
        if (
            review.user.toString() !==
            req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res.status(403).json({
                message: "Vous ne pouvez pas modifier cet avis"
            });
        }

        const { rating, comment } = req.body || {};

        if (rating !== undefined) {
            review.rating = rating;
        }

        if (comment !== undefined) {
            review.comment = comment;
        }

        await review.save();

        await review.populate('user', 'name');
        await review.populate('event', 'title date');

        res.status(200).json(review);

    } catch (err) {

        if (
            err.name === 'ValidationError' ||
            err.name === 'CastError'
        ) {
            return res.status(400).json({
                message: err.message
            });
        }

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};


// 5. Supprimer un avis
const deleteReview = async (req, res) => {

    try {

        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                message: "Avis introuvable"
            });
        }

        // Vérifier les droits de propriété
        if (
            review.user.toString() !==
            req.user._id.toString() &&
            req.user.role !== 'admin'
        ) {
            return res.status(403).json({
                message: "Vous ne pouvez pas supprimer cet avis"
            });
        }

        await Review.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Avis supprimé avec succès"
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


module.exports = {
    getAllReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};
