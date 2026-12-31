import { useState } from 'react';
import api from '../services/api';

export default function EventForm({
    form,
    setForm,
    onSubmit,
    buttonText,
    loading
}) {

    const [generating, setGenerating] = useState(false);
    const [aiError, setAiError] = useState('');

    // Modification des champs du formulaire
    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Génération de la description avec Gemini
    const handleGenerateAI = async () => {

        if (!form.title.trim() || !form.category) {
            setAiError(
                "Veuillez saisir le titre et la catégorie"
            );
            return;
        }

        try {

            setGenerating(true);
            setAiError('');

            const response = await api.post('/ai/draft', {
                title: form.title,
                category: form.category
            });

            setForm(prev => ({
                ...prev,
                description: response.data.description
            }));

        } catch (error) {

    console.error("Erreur Gemini :", error);
    console.error("Réponse serveur :", error.response?.data);

    setAiError(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Erreur lors de la génération"
    );

} finally {

    setGenerating(false);

}
    };

    return (

        <form
            className="auth-card event-form"
            onSubmit={onSubmit}
        >

            <label>Titre</label>

            <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
            />
               <label>Catégorie</label>

            <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
            >

                <option value="">
                    Choisir une catégorie
                </option>

                <option value="Technologie">
                    Technologie
                </option>

                <option value="Robotique">
                    Robotique
                </option>

                <option value="Entrepreneuriat">
                    Entrepreneuriat
                </option>

                <option value="Formation">
                    Formation
                </option>

                <option value="Culture">
                    Culture
                </option>

                <option value="Sport">
                    Sport
                </option>

            </select>
            <br></br>


            <label>Description</label>

            <button
                type="button"
                className="btn-ai"
                onClick={handleGenerateAI}
                disabled={generating}
            >

                {generating
                    ? 'Génération en cours...'
                    : '✨ Générer avec Gemini'}

            </button>

            {aiError && (
                <p className="error">
                    {aiError}
                </p>
            )}

            <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                required
            />

            <label>Date</label>

            <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
            />

            <label>Lieu</label>

            <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                required
            />

         
            <button
                type="submit"
                className="btn"
                disabled={loading || generating}
            >

                {loading
                    ? 'Enregistrement...'
                    : buttonText}

            </button>

        </form>
    );
}