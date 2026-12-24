
const Workshop = require('../models/workshopModel');
const Event = require('../models/eventModel');

// 1. Afficher tous les ateliers
const getAllWorkshops = async (req, res) => {

    try {

        const { eventId } = req.query;

        let filtre = {};

        if (eventId) {
            filtre.event = eventId;
        }

        const workshops = await Workshop.find(filtre)
            .populate('event', 'title date location');

        res.status(200).json({
            total: workshops.length,
            workshops: workshops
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


// 2. Afficher un atelier par ID
const getWorkshopById = async (req, res) => {

    try {

        const workshop = await Workshop.findById(
            req.params.id
        ).populate('event', 'title date location');

        if (!workshop) {
            return res.status(404).json({
                message: "Atelier introuvable"
            });
        }

        res.status(200).json(workshop);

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


// 3. Créer un atelier
const createWorkshop = async (req, res) => {

    try {

        const {
            title,
            description,
            duration,
            eventId
        } = req.body || {};

        if (
            !title ||
            !description ||
            duration === undefined ||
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

        // Créer l'atelier
        const workshop = await Workshop.create({
            title,
            description,
            duration,
            event: eventId
        });

        await workshop.populate(
            'event',
            'title date location'
        );

        res.status(201).json(workshop);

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


// 4. Modifier un atelier
const updateWorkshop = async (req, res) => {

    try {

        const {
            title,
            description,
            duration,
            eventId
        } = req.body || {};

        const modifications = {};

        if (title !== undefined)
            modifications.title = title;

        if (description !== undefined)
            modifications.description = description;

        if (duration !== undefined)
            modifications.duration = duration;

        // Vérifier le nouvel événement
        if (eventId !== undefined) {

            const event = await Event.findById(eventId);

            if (!event) {
                return res.status(404).json({
                    message: "Événement introuvable"
                });
            }

            modifications.event = eventId;
        }

        const workshop = await Workshop.findByIdAndUpdate(
            req.params.id,
            modifications,
            {
                new: true,
                runValidators: true
            }
        ).populate('event', 'title date location');

        if (!workshop) {
            return res.status(404).json({
                message: "Atelier introuvable"
            });
        }

        res.status(200).json(workshop);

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


// 5. Supprimer un atelier
const deleteWorkshop = async (req, res) => {

    try {

        const workshop = await Workshop.findByIdAndDelete(
            req.params.id
        );

        if (!workshop) {
            return res.status(404).json({
                message: "Atelier introuvable"
            });
        }

        res.status(200).json({
            message: "Atelier supprimé avec succès"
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
    getAllWorkshops,
    getWorkshopById,
    createWorkshop,
    updateWorkshop,
    deleteWorkshop
};
