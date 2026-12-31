const Event = require('../models/eventModel');
const Workshop = require('../models/workshopModel');
const Review = require('../models/reviewModel');



const getAllEvents = async (req, res) => {
    try {

        const { location, category } = req.query;

        let filtre = {};

        if (location) {
            filtre.location = location;
        }

        if (category) {
            filtre.category = category;
        }

        const events = await Event.find(filtre)
            .populate('participants', 'name');

        res.status(200).json({
            total: events.length,
            events: events
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};
const getEventById = async (req, res) => {
    try {

        const event = await Event.findById(req.params.id)
            .populate('participants', 'name');

        if (!event) {
            return res.status(404).json({
                message: "Événement non trouvé"
            });
        }

        res.status(200).json(event);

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

const createEvent = async (req, res) => {

    try {

        const {
            title,
            description,
            date,
            location,
            category,
            
        } = req.body || {};

        if (
            !title ||
            !description ||
            !date ||
            !location ||
            !category
        ) {
            return res.status(400).json({
                message: "Tous les champs sont obligatoires"
            });
        }

        const event = await Event.create({
            title,
            description,
            date,
            location,
            category,
            
            participants: []
        });

        res.status(201).json(event);

    } catch (err) {

        if (err.name === 'ValidationError' ||
            err.name === 'CastError') {

            return res.status(400).json({
                message: err.message
            });
        }

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};

const updateEvent = async (req, res) => {
    try {

        const {
            title,
            description,
            date,
            location,
            category,
            
        } = req.body || {};

        const modifications = {};

        if (title !== undefined)
            modifications.title = title;

        if (description !== undefined)
            modifications.description = description;

        if (date !== undefined)
            modifications.date = date;

        if (location !== undefined)
            modifications.location = location;

        if (category !== undefined)
            modifications.category = category;

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            modifications,
            {
                new: true,
                runValidators: true
            }
        ).populate('participants', 'name');

        if (!event) {
            return res.status(404).json({
                message: "Événement introuvable"
            });
        }

        res.status(200).json(event);

    } catch (err) {

        if (err.name === 'ValidationError' ||
            err.name === 'CastError') {

            return res.status(400).json({
                message: err.message
            });
        }

        res.status(500).json({
            message: err.message
        });
    }
};
const deleteEvent = async (req, res) => {
    try {

        const id = req.params.id;

        const event = await Event.findById(id);

        if (!event) {
            return res.status(404).json({
                message: "Événement introuvable"
            });
        }

        const workshop = await Workshop.findOne({
            event: id
        });

        const review = await Review.findOne({
            event: id
        });

        if (workshop || review) {
            return res.status(400).json({
                message: "Cet événement possède des ateliers ou des avis"
            });
        }

        await Event.findByIdAndDelete(id);

        res.status(200).json({
            message: "Événement supprimé avec succès"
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
};// 6. Participer à un événement
const joinEvent = async (req, res) => {
    try {

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Événement introuvable"
            });
        }

        // Vérifier si le membre participe déjà
        const dejaInscrit = event.participants.find(
            id => id.toString() === req.user._id.toString()
        );

        if (!dejaInscrit) {
            event.participants.push(req.user._id);
            await event.save();
        }

        await event.populate('participants', 'name');

        res.status(200).json({
            message: "Participation enregistrée",
            event: event
        });

    } catch (err) {

        if (err.name === 'CastError') {
            return res.status(400).json({
                message: "Identifiant invalide"
            });
        }

        res.status(500).json({
            message: err.message
        });
    }
};

// 7. Annuler la participation
const leaveEvent = async (req, res) => {
    try {

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Événement introuvable"
            });
        }

        // Garder tous les participants sauf le membre connecté
        event.participants = event.participants.filter(
            id => id.toString() !== req.user._id.toString()
        );

        await event.save();

        await event.populate('participants', 'name');

        res.status(200).json({
            message: "Participation annulée",
            event: event
        });

    } catch (err) {

        if (err.name === 'CastError') {
            return res.status(400).json({
                message: "Identifiant invalide"
            });
        }

        res.status(500).json({
            message: err.message
        });
    }
};

const getMyEvents = async (req, res) => {

    try {

        const events = await Event.find({
            participants: req.user._id
        }).populate('participants', 'name');

        res.status(200).json({
            total: events.length,
            events: events
        });

    } catch (err) {

        res.status(500).json({
            message: "Erreur serveur"
        });
    }
};


module.exports = {
    getAllEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent,
    joinEvent,
    leaveEvent,
    getMyEvents
};