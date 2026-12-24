import { useState, useEffect } from 'react';

import {
    useParams,
    useNavigate,
    Link
} from 'react-router-dom';

import WorkshopForm from '../../components/WorkshopForm';
import api from '../../services/api';

export default function WorkshopEdit() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: '',
        description: '',
        duration: '',
        eventId: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {

        const fetchWorkshop = async () => {

            setLoading(true);
            setError('');
            setLoadError(false);

            try {

                const res = await api.get(
                    `/workshops/${id}`
                );

                const workshop = res.data;

                setForm({
                    title: workshop.title,
                    description: workshop.description,
                    duration: workshop.duration,
                    eventId: workshop.event?._id || ''
                });

            } catch (err) {

                setLoadError(true);

                setError(
                    err.response?.data?.message
                    || 'Impossible de charger cet atelier'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchWorkshop();

    }, [id]);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setSaving(true);

        try {

            await api.put(`/workshops/${id}`, {
                ...form,
                duration: Number(form.duration)
            });

            navigate('/admin/workshops');

        } catch (err) {

            setError(
                err.response?.data?.message
                || 'Erreur de modification'
            );

        } finally {

            setSaving(false);
        }
    };

    if (loading) return <p>Chargement...</p>;

    if (loadError) return <p className="error">{error}</p>;

    return (

        <div>

            <Link to="/admin/workshops">
                ← Retour aux ateliers
            </Link>

            <h1>Modifier un atelier</h1>

            {error && (
                <p className="error">{error}</p>
            )}

            <WorkshopForm
                form={form}
                setForm={setForm}
                onSubmit={handleSubmit}
                buttonText="Enregistrer les modifications"
                loading={saving}
            />

        </div>
    );
}