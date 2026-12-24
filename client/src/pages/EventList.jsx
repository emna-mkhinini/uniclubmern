import { useState, useEffect } from 'react';

import { useSelector, useDispatch } from 'react-redux';

import {
    setEvents,
    setCategory,
    resetFilter
} from '../redux/eventSlice';

import api from '../services/api';

import EventCard from '../components/EventCard';

export default function EventList() {

    const dispatch = useDispatch();

    const events = useSelector(
        (state) => state.events.items
    );

    const category = useSelector(
        (state) => state.events.category
    );

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    useEffect(() => {

        document.title = 'UniClub - Événements';

        const fetchEvents = async () => {

            try {

                const res = await api.get('/events');

                dispatch(setEvents(res.data.events));

            } catch (err) {

                setError(
                    err.response?.data?.message
                    || 'Impossible de charger les événements'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchEvents();

    }, [dispatch]);

    const categories = [
        ...new Set(events.map(event => event.category))
    ];

    const filteredEvents = events.filter((event) =>
        category === '' || event.category === category
    );

    if (loading) {
        return <p>Chargement des événements...</p>;
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    return (

        <section>

            <div className="section-header">

                <h2>Nos événements</h2>

                <select
                    value={category}
                    onChange={(e) =>
                        dispatch(setCategory(e.target.value))
                    }
                >

                    <option value="">
                        Toutes les catégories
                    </option>

                    {categories.map((cat) => (

                        <option key={cat} value={cat}>
                            {cat}
                        </option>

                    ))}

                </select>

                <button
                    className="btn-theme-toggle"
                    onClick={() => dispatch(resetFilter())}
                >
                    Réinitialiser
                </button>

            </div>

            <p>{filteredEvents.length} événement(s)</p>

            <div className="event-grid">

                {filteredEvents.map((event) => (

                    <EventCard
                        key={event._id}
                        event={event}
                    />

                ))}

            </div>

            {filteredEvents.length === 0 && (
                <p>Aucun événement trouvé.</p>
            )}

        </section>
    );
}