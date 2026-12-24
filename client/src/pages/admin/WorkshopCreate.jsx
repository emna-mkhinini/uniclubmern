import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import WorkshopForm from '../../components/WorkshopForm';
import api from '../../services/api';

export default function WorkshopCreate() {

    const [form, setForm] = useState({
        title: '',
        description: '',
        duration: '',
        eventId: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setLoading(true);

        try {

            await api.post('/workshops', {
                ...form,
                duration: Number(form.duration)
            });

            navigate('/admin/workshops');

        } catch (err) {

            setError(
                err.response?.data?.message
                || "Erreur lors de l'ajout"
            );

        } finally {

            setLoading(false);
        }
    };

    return (

        <div>

            <Link to="/admin/workshops">
                ← Retour aux ateliers
            </Link>

            <h1>Ajouter un atelier</h1>

            {error && (
                <p className="error">{error}</p>
            )}

            <WorkshopForm
                form={form}
                setForm={setForm}
                onSubmit={handleSubmit}
                buttonText="Ajouter"
                loading={loading}
            />

        </div>
    );
}