import { useState, useEffect } from 'react';

import { Link } from 'react-router-dom';

import api from '../services/api';

export default function WorkshopList() {

    const [workshops, setWorkshops] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    useEffect(() => {

        document.title = 'UniClub - Ateliers';

        const fetchWorkshops = async () => {

            try {

                const res = await api.get('/workshops');

                setWorkshops(res.data.workshops);

            } catch (err) {

                setError(
                    err.response?.data?.message
                    || 'Impossible de charger les ateliers'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchWorkshops();

    }, []);

    if (loading) {
        return <p>Chargement des ateliers...</p>;
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    return (

        <section>

            <h1>Nos ateliers</h1>

            <p>{workshops.length} atelier(s)</p>

            <div className="event-grid">

                {workshops.map((workshop) => (

                    <div
                        key={workshop._id}
                        className="event-card"
                    >

                        <span className="category">
                            Atelier
                        </span>

                        <h3>{workshop.title}</h3>

                        <p>{workshop.description}</p>

                        <p>
                            Durée : {workshop.duration} minutes
                        </p>

                        <p>
                            Événement : {workshop.event?.title}
                        </p>

                        {workshop.event && (

                            <Link
                                className="btn btn-link"
                                to={`/events/${workshop.event._id}`}
                            >
                                Voir l'événement
                            </Link>

                        )}

                    </div>

                ))}

            </div>

            {workshops.length === 0 && (
                <p>Aucun atelier disponible.</p>
            )}

        </section>
    );
}