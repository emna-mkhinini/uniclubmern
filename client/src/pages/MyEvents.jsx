import { useState, useEffect } from 'react';

import { useSelector } from 'react-redux';

import { Link } from 'react-router-dom';

import EventCard from '../components/EventCard';

import api from '../services/api';

export default function MyEvents() {

    const user = useSelector(
        state => state.auth.user
    );

    const [events, setEvents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    useEffect(() => {

        document.title = 'UniClub - Mes événements';

        const fetchMyEvents = async () => {

            setLoading(true);
            setError('');

            try {

                const res = await api.get(
                    '/events/my-events'
                );

                setEvents(res.data.events);

            } catch (err) {

                setError(
                    err.response?.data?.message
                    || 'Impossible de charger vos événements'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchMyEvents();

    }, [user?._id]);

    if (loading) {

        return <p>Chargement...</p>;

    }

    if (error) {

        return <p className="error">{error}</p>;

    }

    return (

        <section>

            <h1>Mes événements</h1>

            <p>Bonjour, {user?.name}</p>

            <p>
                Vous participez à {events.length} événement(s).
            </p>

            {events.length === 0 ? (

                <div className="empty-state">

                    <h2>Aucune participation</h2>

                    <p>
                        Vous ne participez encore
                        à aucun événement.
                    </p>

                    <Link
                        to="/events"
                        className="btn btn-link"
                    >
                        Découvrir les événements
                    </Link>

                </div>

            ) : (

                <div className="event-grid">

                    {events.map(event => (

                        <EventCard
                            key={event._id}
                            event={event}
                        />

                    ))}

                </div>

            )}

        </section>
    );
}