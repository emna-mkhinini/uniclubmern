const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const connectDB = require('./config/db');

const eventRoutes = require('./routes/eventRoutes');
const userRoutes = require('./routes/userRoutes');
const profileRoutes = require('./routes/profileRoutes');
const workshopRoutes = require('./routes/workshopRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({
    origin: [
        'http://localhost:5173',
        process.env.CLIENT_URL
    ].filter(Boolean)
}));

app.use(express.json());

// Routes
app.use('/api/events', eventRoutes);
app.use('/api/users', userRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/workshops', workshopRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/ai', aiRoutes);

// Route principale
app.get('/', (req, res) => {

    res.json({
        message: "API UniClub"
    });

});

const startServer = async () => {

    await connectDB();

    app.listen(PORT, () => {

        console.log(
            `Serveur disponible sur http://localhost:${PORT}`
        );

    });

};

startServer();
