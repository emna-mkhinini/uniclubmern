
const express = require('express');
const router = express.Router();

const {
    getAllEvents,
    getMyEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent,
    joinEvent,
    leaveEvent
} = require('../controllers/eventController');

const {
    protect,
    adminOnly
} = require('../middlewares/authMiddleware');

// Consultation publique
router.get('/', getAllEvents);

router.get('/my-events', protect, getMyEvents);

router.get('/:id', getEventById);

// Actions réservées aux administrateurs
router.post('/', protect, adminOnly, createEvent);

router.put('/:id', protect, adminOnly, updateEvent);

router.delete('/:id', protect, adminOnly, deleteEvent);

// Participation aux événements
router.post('/:id/join', protect, joinEvent);

router.delete('/:id/leave', protect, leaveEvent);

module.exports = router;
