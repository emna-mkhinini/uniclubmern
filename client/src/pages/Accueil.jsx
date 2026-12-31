import { useState, useEffect } from 'react';

import { useSelector, useDispatch } from 'react-redux';

import { Link } from 'react-router-dom';

import { setEvents } from '../redux/eventSlice';

import api from '../services/api';

import Header from '../components/Header';
import EventCard from '../components/EventCard';

export default function Accueil() {

    const dispatch = useDispatch();

    const events = useSelector(
        (state) => state.events.items
    );

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    useEffect(() => {

        document.title = 'UniClub - Accueil';

        const fetchEvents = async () => {

            try {

                const res = await api.get('/events');

                dispatch(setEvents(res.data.events));

            } catch (err) {

                setError('Impossible de charger les événements');

            } finally {

                setLoading(false);
            }
        };

        fetchEvents();

    }, [dispatch]);

    // Garder les 3 prochains événements, du plus proche au plus loin
    const prochains = events
        .filter(event => new Date(event.date) >= new Date())
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 3);

    return (

        <main>

            <Header
                titre="Bienvenue sur UniClub"
                sousTitre="Découvrez les événements et ateliers de votre club."
            />

        

            <div className="section-header">
                <h2>Comment ça marche ?</h2>
            </div>

            <section className="stats-grid">

                <div className="stat-card">
                    <h3>1. Inscrivez-vous</h3>
                    <p>Créez votre compte en quelques secondes.</p>
                </div>

                <div className="stat-card">
                    <h3>2. Participez</h3>
                    <p>Choisissez un événement et rejoignez-le.</p>
                </div>

                <div className="stat-card">
                    <h3>3. Donnez votre avis</h3>
                    <p>Partagez votre expérience avec les autres.</p>
                </div>

            </section>

            <div className="section-header">

                <h2>Prochains événements</h2>

                <Link to="/events" className="btn-theme-toggle">
                    Voir tous
                </Link>

            </div>

            {loading && <p>Chargement...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && (

                <div className="event-grid">

                    {prochains.map((event) => (

                        <EventCard
                            key={event._id}
                            event={event}
                        />

                    ))}

                </div>

            )}

            {!loading && !error && prochains.length === 0 && (
                <p>Aucun événement à venir.</p>
            )}

        </main>
    );
}