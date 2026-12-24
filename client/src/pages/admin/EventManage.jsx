import { useState, useEffect } from 'react';

import { Link } from 'react-router-dom';

import {
    useSelector,
    useDispatch
} from 'react-redux';

import api from '../../services/api';
import { setEvents } from '../../redux/eventSlice';

export default function EventManage() {

    const events = useSelector(
        state => state.events.items
    );

    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {

        const fetchEvents = async () => {

            try {

                const res = await api.get('/events');

                dispatch(setEvents(res.data.events));

            } catch (err) {

                setError(
                    err.response?.data?.message
                    || 'Erreur de chargement'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchEvents();

    }, [dispatch]);

    const handleDelete = async (id) => {

        const confirmation = window.confirm(
            'Voulez-vous supprimer cet événement ?'
        );

        if (!confirmation) return;

        setError('');
        setSuccess('');
        setDeletingId(id);

        try {

            await api.delete(`/events/${id}`);

            const res = await api.get('/events');

            dispatch(setEvents(res.data.events));

            setSuccess('Événement supprimé avec succès');

        } catch (err) {

            setError(
                err.response?.data?.message
                || 'Erreur de suppression'
            );

        } finally {

            setDeletingId(null);
        }
    };

    if (loading) return <p>Chargement...</p>;

    return (

        <div>

            <Link to="/admin">
                ← Tableau de bord
            </Link>

            <div className="section-header">

                <h1>Gestion des événements</h1>

                <Link
                    to="/admin/events/create"
                    className="btn-add"
                >
                    + Ajouter un événement
                </Link>

            </div>

            {error && (
                <p className="error">{error}</p>
            )}

            {success && (
                <p className="success">{success}</p>
            )}

            <div className="table-container">

                <table className="admin-table">

                    <thead>
                        <tr>
                            <th>Titre</th>
                            <th>Catégorie</th>
                            <th>Date</th>
                            <th>Lieu</th>
                            <th>Participants</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {events.map(event => (

                            <tr key={event._id}>

                                <td>{event.title}</td>

                                <td>{event.category}</td>

                                <td>
                                    {new Date(event.date)
                                        .toLocaleDateString('fr-FR')}
                                </td>

                                <td>{event.location}</td>

                                <td>
                                    {event.participants?.length || 0}
                                </td>

                                <td>

                                    <div className="table-actions">

                                        <Link
                                            to={`/admin/events/${event._id}/edit`}
                                            className="btn-edit"
                                        >
                                            Modifier
                                        </Link>

                                        <button
                                            className="btn-delete"
                                            disabled={deletingId !== null}
                                            onClick={() =>
                                                handleDelete(event._id)
                                            }
                                        >
                                            {deletingId === event._id
                                                ? 'Suppression...'
                                                : 'Supprimer'}
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {events.length === 0 && (
                <p>Aucun événement disponible.</p>
            )}

        </div>
    );
}