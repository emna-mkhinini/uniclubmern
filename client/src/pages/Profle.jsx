import { useState, useEffect } from 'react';

import api from '../services/api';

export default function MyAccount() {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    useEffect(() => {

        const fetchUser = async () => {

            try {

                const res = await api.get('/users/profile');

                setUser(res.data);

            } catch (err) {

                setError(
                    err.response?.data?.message
                    || 'Impossible de charger votre compte'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchUser();

    }, []);

    if (loading) {
        return <p>Chargement...</p>;
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    if (!user) {
        return <p>Utilisateur introuvable.</p>;
    }

    return (

        <div className="detail-card">

            <h1>Mon compte</h1>

            <p>
                <strong>Nom : </strong>
                {user.name}
            </p>

            <p>
                <strong>Email : </strong>
                {user.email}
            </p>

            <p>
                <strong>Rôle : </strong>
                {user.role === 'admin'
                    ? 'Administrateur'
                    : 'Membre'}
            </p>

        </div>
    );
}