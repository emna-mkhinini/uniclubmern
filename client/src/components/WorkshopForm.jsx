import { useState, useEffect } from 'react';
import api from '../services/api';

export default function WorkshopForm({
    form,
    setForm,
    onSubmit,
    buttonText,
    loading
}) {

    const [events, setEvents] = useState([]);
    const [loadingEvents, setLoadingEvents] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        const fetchEvents = async () => {

            try {

                const res = await api.get('/events');

                setEvents(res.data.events);

            } catch (err) {

                setError(
                    err.response?.data?.message
                    || 'Impossible de charger les événements'
                );

            } finally {

                setLoadingEvents(false);
            }
        };

        fetchEvents();

    }, []);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (

        <form
            className="auth-card event-form"
            onSubmit={onSubmit}
        >

            {error && (
                <p className="error">{error}</p>
            )}

            <label>Titre de l'atelier</label>

            <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
            />

            <label>Description</label>

            <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                required
            />

            <label>Durée en minutes</label>

            <input
                type="number"
                name="duration"
                value={form.duration}
                onChange={handleChange}
                min="1"
                required
            />

            <label>Événement associé</label>

            <select
                name="eventId"
                value={form.eventId}
                onChange={handleChange}
                disabled={loadingEvents || !!error}
                required
            >

                <option value="">
                    {loadingEvents
                        ? 'Chargement...'
                        : 'Choisir un événement'}
                </option>

                {events.map(event => (

                    <option
                        key={event._id}
                        value={event._id}
                    >
                        {event.title}
                    </option>

                ))}

            </select>

            {!loadingEvents && !error && events.length === 0 && (
                <p>Aucun événement disponible. Créez un événement avant d'ajouter un atelier.</p>
            )}

            <button
                type="submit"
                className="btn"
                disabled={
                    loading ||
                    loadingEvents ||
                    !!error ||
                    events.length === 0
                }
            >

                {loading
                    ? 'Enregistrement...'
                    : buttonText}

            </button>

        </form>
    );
}