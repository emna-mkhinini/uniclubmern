import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function WorkshopManage() {

    const [workshops, setWorkshops] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {

        const fetchWorkshops = async () => {

            try {

                const res = await api.get('/workshops');

                setWorkshops(res.data.workshops);

            } catch (err) {

                setError(
                    err.response?.data?.message
                    || 'Erreur de chargement'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchWorkshops();

    }, []);

    const handleDelete = async (id) => {

        const confirmation = window.confirm(
            'Voulez-vous supprimer cet atelier ?'
        );

        if (!confirmation) return;

        setError('');
        setSuccess('');
        setDeletingId(id);

        try {

            await api.delete(`/workshops/${id}`);

            setWorkshops(prev =>
                prev.filter(workshop => workshop._id !== id)
            );

            setSuccess('Atelier supprimé avec succès');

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

                <h1>Gestion des ateliers</h1>

                <Link
                    to="/admin/workshops/create"
                    className="btn-add"
                >
                    + Ajouter un atelier
                </Link>

            </div>

            {error && (
                <p className="error">{error}</p>
            )}

            {success && (
                <p className="success">{success}</p>
            )}

            <p>{workshops.length} atelier(s)</p>

            <div className="table-container">

                <table className="admin-table">

                    <thead>
                        <tr>
                            <th>Titre</th>
                            <th>Description</th>
                            <th>Durée</th>
                            <th>Événement</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {workshops.map(workshop => (

                            <tr key={workshop._id}>

                                <td>{workshop.title}</td>

                                <td>{workshop.description}</td>

                                <td>{workshop.duration} min</td>

                                <td>

                                    {workshop.event ? (

                                        <Link
                                            to={`/events/${workshop.event._id}`}
                                        >
                                            {workshop.event.title}
                                        </Link>

                                    ) : (

                                        'Événement indisponible'

                                    )}

                                </td>

                                <td>

                                    <div className="table-actions">

                                        <Link
                                            to={`/admin/workshops/${workshop._id}/edit`}
                                            className="btn-edit"
                                        >
                                            Modifier
                                        </Link>

                                        <button
                                            className="btn-delete"
                                            disabled={deletingId !== null}
                                            onClick={() =>
                                                handleDelete(workshop._id)
                                            }
                                        >
                                            {deletingId === workshop._id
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

            {workshops.length === 0 && !error && (
                <p>Aucun atelier disponible.</p>
            )}

        </div>
    );
}