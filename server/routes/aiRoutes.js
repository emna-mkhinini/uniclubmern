const express = require('express');

const router = express.Router();

const {
    protect,
    adminOnly
} = require('../middlewares/authMiddleware');

const {
    genererDescription
} = require('../services/geminiService');


// POST /api/ai/draft

router.post('/draft', protect, adminOnly, async (req, res) => {

    try {

        const { title, category } = req.body;


        // Validation des données

        if (
            typeof title !== 'string'
            || !title.trim()
            || typeof category !== 'string'
            || !category.trim()
        ) {

            return res.status(400).json({

                message: 'Le titre et la catégorie sont obligatoires'

            });

        }

        if (title.length > 150 || category.length > 100) {

            return res.status(400).json({
                message: 'Titre ou catégorie trop long'
            });

        }


        // Appeler le service Gemini

        const description = await genererDescription(
            title.trim(),
            category.trim()
        );


        // Retourner le résultat

        res.status(200).json({

            description: description

        });


    } catch (error) {

        console.error('Erreur Gemini :', error.status || error.name);

        res.status(502).json({

            message: 'Impossible de générer la description avec Gemini'

        });

    }

});

module.exports = router;