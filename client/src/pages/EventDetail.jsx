import { useState, useEffect } from 'react';
import ReviewSection from '../components/ReviewSection';
import {
    useParams,
    useNavigate,
    Link
} from 'react-router-dom';
import { getEventImage } from '../utils/eventImage';
import {
    useSelector,
    useDispatch
} from 'react-redux';

import { updateEvent } from '../redux/eventSlice';

import api from '../services/api';

export default function EventDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const dispatch = useDispatch();

    const user = useSelector(
        state => state.auth.user
    );

    const [event, setEvent] = useState(null);

    const [loading, setLoading] = useState(true);

    const [processing, setProcessing] = useState(false);

    const [error, setError] = useState('');

    const [success, setSuccess] = useState('');

    // Récupérer les détails de l'événement

    useEffect(() => {

        const fetchEvent = async () => {

            setLoading(true);
            setError('');
            setSuccess('');
            setEvent(null);

            try {

                const res = await api.get(`/events/${id}`);

                setEvent(res.data);

            } catch (err) {

                setError(
                    err.response?.data?.message
                    || 'Événement introuvable'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchEvent();

    }, [id]);

    // Vérifier si l'utilisateur participe déjà

    const isParticipant = !!user && !!event &&
        event.participants?.some(
            participant => participant._id === user._id
        );

    // Participer à un événement

  const handleJoin = async () => {

    setProcessing(true);
    setError('');
    setSuccess('');

    try {

        const res = await api.post(
            `/events/${id}/join`
        );

        setEvent(res.data.event);

        dispatch(updateEvent(res.data.event));

       

    } catch (err) {

        setError(
            err.response?.data?.message
            || 'Erreur lors de la participation'
        );

    } finally {

        setProcessing(false);
    }
};
    // Annuler la participation

  const handleLeave = async () => {

    const confirmation = window.confirm(
        'Voulez-vous annuler votre participation ?'
    );

    if (!confirmation) return;

    setProcessing(true);
    setError('');
    setSuccess('');

    try {

        const res = await api.delete(
            `/events/${id}/leave`
        );

        setEvent(res.data.event);

        dispatch(updateEvent(res.data.event));

        setSuccess(
            'Participation annulée avec succès'
        );

    } catch (err) {

        setError(
            err.response?.data?.message
            || "Erreur lors de l'annulation"
        );

    } finally {

        setProcessing(false);
    }
};

    if (loading) {

        return <p>Chargement...</p>;

    }

   if (!event) {
    return (
        <div>
            <p className="error">
                {error || 'Événement introuvable'}
            </p>

            <Link to="/events">
                Retour aux événements
            </Link>
        </div>
    );
}
    return (

        <div className="detail-card">
<img
    className="event-detail-image"
    src={getEventImage(event.category)}
    alt={event.title}
/>
            <span className="category">
                {event.category}
            </span>

            <h1>{event.title}</h1>

            <p>{event.description}</p>

            <p>
                <strong>Date : </strong>

                {new Date(event.date)
                    .toLocaleDateString('fr-FR')}
            </p>

            <p>
                <strong>Lieu : </strong>

                {event.location}
            </p>

            <hr />

            <h3>
                Participants ({event.participants?.length || 0})
            </h3>

            {event.participants?.length === 0 && (

                <p>Aucun participant pour le moment.</p>

            )}

            <ul>

                {event.participants?.map(participant => (

                    <li key={participant._id}>

                        {participant.name}

                        {participant._id === user?._id
                            && ' (Vous)'}

                    </li>

                ))}

            </ul>

            {error && (
                <p className="error">{error}</p>
            )}

            {success && (
                <p className="success">{success}</p>
            )}

            <div className="participation-actions">

                {!user ? (

                    <Link
                        to="/login"
                        className="btn btn-link"
                    >
                        Connectez-vous pour participer
                    </Link>

                ) : isParticipant ? (

                    <>

                        <p className="success">
                            Vous participez à cet événement.
                        </p>

                        <button
                            className="btn-leave"
                            onClick={handleLeave}
                            disabled={processing}
                        >

                            {processing
                                ? 'Traitement...'
                                : 'Annuler ma participation'}

                        </button>

                    </>

                ) : (

                    <button
                        className="btn"
                        onClick={handleJoin}
                        disabled={processing}
                    >

                        {processing
                            ? 'Traitement...'
                            : "Participer à l'événement"}

                    </button>

                )}

                          </div>

            <ReviewSection
                key={event._id}
                event={event}
            />

            <button
                className="btn-back"
                onClick={() => navigate('/events')}
            >
                Retour aux événements
            </button>

        </div>
    );
}
