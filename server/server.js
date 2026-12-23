
const express = require('express');

const app = express();

const PORT = 3000;
app.use(express.json());
let events = [
    {
        id: 1,
        title: "Hackathon IA",
        description: "Compétition en intelligence artificielle",
        date: "2027-01-15",
        location: "Sousse",
        category: "Technologie"
    },
    {
        id: 2,
        title: "Workshop React",
        description: "Initiation au développement React",
        date: "2027-01-20",
        location: "Monastir",
        category: "Formation"
    },
    {
        id: 3,
        title: "Tournoi de football",
        description: "Compétition sportive universitaire",
        date: "2027-01-25",
        location: "Sousse",
        category: "Sport"
    }
];

app.get('/', (req, res) => {
    res.json({
        message: "Bienvenue dans l'API UniClub"
    });
});

app.get('/api/events', (req, res) => {

    const { location, category } = req.query;

    let result = events;

    if (location) {
        result = result.filter(e =>
            e.location.toLowerCase() === location.toLowerCase()
        );
    }

    if (category) {
        result = result.filter(e =>
            e.category.toLowerCase() === category.toLowerCase()
        );
    }

    res.status(200).json(result);
});
app.get('/api/events/:id', (req, res) => {

    const id = Number(req.params.id);

    const event = events.find(e => e.id === id);

    if (!event) {
        return res.status(404).json({
            message: "Événement introuvable"
        });
    }

    res.status(200).json(event);
});
app.post('/api/events', (req, res) => {

    const {
        title,
        description,
        date,
        location,
        category
    } = req.body;

    if (!title || !description || !date ||
        !location || !category) {

        return res.status(400).json({
            message: "Tous les champs sont obligatoires"
        });
    }

    const newEvent = {
        id: Date.now(),
        title,
        description,
        date,
        location,
        category
    };

    events.push(newEvent);

    res.status(201).json(newEvent);
});
app.listen(PORT, () => {
    console.log(`Serveur disponible sur http://localhost:${PORT}`);
});
