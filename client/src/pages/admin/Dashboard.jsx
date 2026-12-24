import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function Dashboard() {

    const { user } = useSelector(
        state => state.auth
    );

    const [stats, setStats] = useState({
        events: 0,
        workshops: 0,
        users: 0,
        reviews: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        const fetchStats = async () => {

            try {

                const events = await api.get('/events');

                const workshops = await api.get('/workshops');

                const users = await api.get('/users');

                const reviews = await api.get('/reviews');

                setStats({
                    events: events.data.total,
                    workshops: workshops.data.total,
                    users: users.data.total,
                    reviews: reviews.data.total
                });

            } catch (err) {

                setError(
                    err.response?.data?.message
                    || 'Erreur de chargement'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchStats();

    }, []);

    if (loading) return <p>Chargement...</p>;

    if (error) return <p className="error">{error}</p>;

    return (

        <div>

            <h1>Tableau de bord</h1>
            <div className="stats-grid admin-stats-grid">

                <div className="stat-card">
                    <h3>Événements</h3>
                    <h2>{stats.events}</h2>
                </div>

                <div className="stat-card">
                    <h3>Ateliers</h3>
                    <h2>{stats.workshops}</h2>
                </div>

                <div className="stat-card">
                    <h3>Utilisateurs</h3>
                    <h2>{stats.users}</h2>
                </div>

                <div className="stat-card">
                    <h3>Avis</h3>
                    <h2>{stats.reviews}</h2>
                </div>

            </div>

            <h2>Administration</h2>

<div className="management-grid">

    <div className="management-card">

        <span className="management-icon">📅</span>

        <h3>Gestion des événements</h3>

        <p>
            Ajouter, modifier et supprimer
            les événements du club.
        </p>

        <Link
            to="/admin/events"
            className="btn"
        >
            Gérer les événements
        </Link>

    </div>

    <div className="management-card">

        <span className="management-icon">🎓</span>

        <h3>Gestion des ateliers</h3>

        <p>
            Organiser et gérer les ateliers
            du club universitaire.
        </p>

        <Link
            to="/admin/workshops"
            className="btn"
        >
            Gérer les ateliers
        </Link>

    </div>

    <div className="management-card">

        <span className="management-icon">👥</span>

        <h3>Gestion des membres</h3>

        <p>
            Consulter les utilisateurs,
            modifier les rôles et gérer les comptes.
        </p>

        <Link
            to="/admin/users"
            className="btn"
        >
            Gérer les membres
        </Link>

    </div>

</div>

        </div>
    );
}