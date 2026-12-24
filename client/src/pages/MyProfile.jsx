import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import ProfileForm from '../components/ProfileForm';
import api from '../services/api';

export default function MyProfile() {

    const user = useSelector(
        state => state.auth.user
    );

    const [profile, setProfile] = useState(null);

    const [form, setForm] = useState({
        telephone: '',
        specialite: '',
        bio: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loadError, setLoadError] = useState(false);

    // Récupérer mon profil

    const fetchProfile = async () => {

        setLoading(true);
        setError('');
        setLoadError(false);

        try {

            const res = await api.get('/profiles/me');

            const data = res.data.profile || res.data;

            setProfile(data);

            setForm({
                telephone: data.telephone || '',
                specialite: data.specialite || '',
                bio: data.bio || ''
            });

        } catch (err) {

            if (err.response?.status === 404) {

                setProfile(null);

                setForm({
                    telephone: '',
                    specialite: '',
                    bio: ''
                });

            } else {

                setLoadError(true);

                setError(
                    err.response?.data?.message
                    || 'Erreur de chargement du profil'
                );
            }

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        document.title = 'UniClub - Mon profil';

        fetchProfile();

    }, [user?._id]);

    // Créer ou modifier le profil

    const handleSubmit = async (e) => {

        e.preventDefault();

        setSaving(true);
        setError('');
        setSuccess('');

        try {

            const exists = !!profile;

            if (exists) {

                await api.put('/profiles/me', form);

            } else {

                await api.post('/profiles', form);

            }

            await fetchProfile();

            setSuccess(
                exists
                    ? 'Profil modifié avec succès'
                    : 'Profil créé avec succès'
            );

        } catch (err) {

            setError(
                err.response?.data?.message
                || "Erreur lors de l'enregistrement"
            );

        } finally {

            setSaving(false);
        }
    };

    // Supprimer le profil

    const handleDelete = async () => {

        const confirmation = window.confirm(
            'Voulez-vous supprimer votre profil ?'
        );

        if (!confirmation) return;

        setSaving(true);
        setError('');
        setSuccess('');

        try {

            await api.delete('/profiles/me');

            setProfile(null);

            setForm({
                telephone: '',
                specialite: '',
                bio: ''
            });

            setSuccess('Profil supprimé avec succès');

        } catch (err) {

            setError(
                err.response?.data?.message
                || 'Erreur de suppression'
            );

        } finally {

            setSaving(false);
        }
    };

    if (loading) return <p>Chargement...</p>;

    if (loadError) {

        return <p className="error">{error}</p>;
    }

    return (

    <section className="personal-profile">

        <div className="personal-card">

            {/* Bannière */}

            <div className="profile-banner">

                <h1>Mon espace personnel</h1>

                <p>
                    Bienvenue dans votre espace UniClub
                </p>

            </div>

            <div className="personal-body">

                {/* Informations utilisateur */}

                <div className="personal-header">

                    <div className="profile-avatar">

                        {user?.name?.charAt(0).toUpperCase()}

                    </div>

                    <div className="personal-identity">

                        <h2>{user?.name}</h2>

                        <p>{user?.email}</p>

                        <span className="category">

                            {user?.role === 'admin'
                                ? 'Administrateur'
                                : 'Membre du club'}

                        </span>

                    </div>

                </div>

                <hr />

                <h2>Modifier mes informations</h2>

                {!profile && (

                    <p className="warning">
                        Complétez vos informations pour
                        créer votre profil.
                    </p>

                )}

                {error && (
                    <p className="error">{error}</p>
                )}

                {success && (
                    <p className="success">{success}</p>
                )}

                <ProfileForm
                    form={form}
                    setForm={setForm}
                    onSubmit={handleSubmit}
                    buttonText={
                        profile
                            ? 'Enregistrer les modifications'
                            : 'Créer mon profil'
                    }
                    loading={saving}
                />

                {/* Suppression du profil */}

                {profile && (

                    <div className="profile-delete-zone">

                        <div>

                            <h3>Suppression du profil</h3>

                            <p>
                                Supprimer vos informations
                                personnelles.
                            </p>

                        </div>

                        <button
                            className="btn-delete-profile"
                            onClick={handleDelete}
                            disabled={saving}
                        >
                            Supprimer mon profil
                        </button>

                    </div>

                )}

            </div>

        </div>

    </section>
);
}