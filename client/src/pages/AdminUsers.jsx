import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import api from '../services/api';

export default function AdminUsers() {

    const currentUser = useSelector(
        state => state.auth.user
    );

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('');

    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Récupérer les utilisateurs

    const fetchUsers = async () => {

        setLoading(true);

        try {

            const res = await api.get('/users');

            setUsers(res.data.users);

        } catch (err) {

            setError(
                err.response?.data?.message
                || 'Erreur de chargement des utilisateurs'
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        document.title = 'UniClub - Gestion des membres';

        fetchUsers();

    }, []);

    // Modifier le rôle

    const handleChangeRole = async (id, newRole) => {

        const confirmation = window.confirm(
            `Voulez-vous attribuer le rôle ${newRole} ?`
        );

        if (!confirmation) return;

        setProcessing(true);
        setError('');
        setSuccess('');

        try {

            await api.put(`/users/${id}/role`, {
                role: newRole
            });

            setUsers(prev => prev.map(user =>
                user._id === id
                    ? { ...user, role: newRole }
                    : user
            ));

            setSuccess('Rôle modifié avec succès');

        } catch (err) {

            setError(
                err.response?.data?.message
                || 'Erreur lors de la modification'
            );

        } finally {

            setProcessing(false);
        }
    };

    // Supprimer un utilisateur

    const handleDelete = async (id) => {

        const confirmation = window.confirm(
            'Voulez-vous vraiment supprimer cet utilisateur ?'
        );

        if (!confirmation) return;

        setProcessing(true);
        setError('');
        setSuccess('');

        try {

            await api.delete(`/users/${id}`);

            setUsers(prev => prev.filter(
                user => user._id !== id
            ));

            setSuccess('Utilisateur supprimé avec succès');

        } catch (err) {

            setError(
                err.response?.data?.message
                || 'Erreur lors de la suppression'
            );

        } finally {

            setProcessing(false);
        }
    };

    // Recherche et filtrage

    const filteredUsers = users.filter(user => {

        const keyword = search.trim().toLowerCase();

        const matchesSearch =
            user.name.toLowerCase().includes(keyword)
            || user.email.toLowerCase().includes(keyword);

        const matchesRole =
            roleFilter === ''
            || user.role === roleFilter;

        return matchesSearch && matchesRole;
    });

    // Statistiques

    const totalMembers = users.filter(
        user => user.role === 'member'
    ).length;

    const totalAdmins = users.filter(
        user => user.role === 'admin'
    ).length;

    if (loading) return <p>Chargement...</p>;

    return (

        <section>

            <Link to="/admin">
                ← Retour au Dashboard
            </Link>

            <h1>Gestion des membres</h1>

            <div className="stats-grid">

                <div className="stat-card">
                    <h2>{users.length}</h2>
                    <p>Utilisateurs</p>
                </div>

                <div className="stat-card">
                    <h2>{totalMembers}</h2>
                    <p>Membres</p>
                </div>

                <div className="stat-card">
                    <h2>{totalAdmins}</h2>
                    <p>Administrateurs</p>
                </div>

            </div>

            {error && (
                <p className="error">{error}</p>
            )}

            {success && (
                <p className="success">{success}</p>
            )}

            <div className="user-filters">

                <input
                    type="search"
                    placeholder="Rechercher par nom ou email..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={roleFilter}
                    onChange={e => setRoleFilter(e.target.value)}
                >

                    <option value="">
                        Tous les rôles
                    </option>

                    <option value="member">
                        Membres
                    </option>

                    <option value="admin">
                        Administrateurs
                    </option>

                </select>

                <button
                    className="btn-back"
                    onClick={() => {
                        setSearch('');
                        setRoleFilter('');
                    }}
                >
                    Réinitialiser
                </button>

            </div>

            <p>
                {filteredUsers.length} utilisateur(s)
            </p>

            <div className="table-container">

                <table className="admin-table">

                    <thead>

                        <tr>
                            <th>Nom</th>
                            <th>Email</th>
                            <th>Rôle</th>
                            <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {filteredUsers.map(user => (

                            <tr key={user._id}>

                                <td>

                                    {user.name}

                                    {user._id === currentUser?._id
                                        && ' (Vous)'}

                                </td>

                                <td>{user.email}</td>

                                <td>

                                    <span className={
                                        `role-badge ${user.role}`
                                    }>
                                        {user.role}
                                    </span>

                                </td>

                                <td>

                                    {user._id === currentUser?._id ? (

                                        <small>Compte actuel</small>

                                    ) : (

                                        <div className="user-actions">

                                            <select
                                                value={user.role}
                                                disabled={processing}
                                                onChange={e =>
                                                    handleChangeRole(
                                                        user._id,
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <option value="member">
                                                    Member
                                                </option>

                                                <option value="admin">
                                                    Admin
                                                </option>

                                            </select>

                                            <button
                                                className="btn-leave"
                                                disabled={processing}
                                                onClick={() =>
                                                    handleDelete(user._id)
                                                }
                                            >
                                                Supprimer
                                            </button>

                                        </div>

                                    )}

                                </td>

                            </tr>

                        ))}

                        {filteredUsers.length === 0 && (

                            <tr>

                                <td colSpan={4}>
                                    Aucun utilisateur trouvé.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </section>
    );
}