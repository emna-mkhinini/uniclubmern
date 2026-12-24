import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import EventForm from '../../components/EventForm';
import api from '../../services/api';
import { setEvents } from '../../redux/eventSlice';

export default function EventCreate() {

    const [form, setForm] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        category: '',
        
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setLoading(true);

        try {

            await api.post('/events', form);

            const res = await api.get('/events');

            dispatch(setEvents(res.data.events));

            navigate('/admin/events');

        } catch (err) {

            setError(
                err.response?.data?.message
                || "Erreur lors de l'enregistrement"
            );

        } finally {

            setLoading(false);
        }
    };

    return (

        <div>

            <Link to="/admin/events">
                ← Retour aux événements
            </Link>

            <h1>Ajouter un événement</h1>

            {error && (
                <p className="error">{error}</p>
            )}

            <EventForm
                form={form}
                setForm={setForm}
                onSubmit={handleSubmit}
                buttonText="Ajouter"
                loading={loading}
            />

        </div>
    );
}