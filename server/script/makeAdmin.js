
require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../models/userModel');
const connectDB = require('../config/db');

(async () => {

    try {

        const email = process.argv[2];

        if (!email) {
            console.log(
                'Utilisation : node scripts/makeAdmin.js email@exemple.tn'
            );
            return;
        }

        await connectDB();

        const user = await User.findOneAndUpdate(
            { email: email.trim().toLowerCase() },
            { role: 'admin' },
            { new: true }
        );

        if (!user) {

            console.log(
                `Aucun utilisateur trouvé avec l'email ${email}`
            );

        } else {

            console.log(
                `${user.name} est maintenant admin`
            );

        }

    } catch (err) {

        console.error(err.message);

    } finally {

        await mongoose.disconnect();

    }

})();
