import { Link } from 'react-router-dom';
import { getEventImage } from '../utils/eventImage';

export default function EventCard({ event }) {

    return (

        <div className="event-card">

            <div className="event-image-container">

                <img
                    className="event-image"
                    src={getEventImage(event.category)}
                    alt={event.title}
                />

                <span className="event-category">
                    {event.category}
                </span>

            </div>

            <div className="event-content">

                <h3>{event.title}</h3>

                <p>
                    📅 {new Date(event.date)
                        .toLocaleDateString('fr-FR')}
                </p>

                <p>📍 {event.location}</p>

                <p>
                    👥 {event.participants?.length || 0}
                    {' participants'}
                </p>

                <Link
                    to={`/events/${event._id}`}
                    className="btn btn-link"
                >
                    Découvrir l'événement
                </Link>

            </div>

        </div>
    );
}