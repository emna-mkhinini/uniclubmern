import { useState, useEffect } from 'react';

import {
    useParams,
    useNavigate,
    Link
} from 'react-router-dom';

import { useDispatch } from 'react-redux';

import EventForm from '../../components/EventForm';
import api from '../../services/api';
import { setEvents } from '../../redux/eventSlice';

export default function EventEdit() {

    const { id } = useParams();

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [form, setForm] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        category: '',
        image: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {

        const fetchEvent = async () => {

            setLoading(true);
            setNotFound(false);
            setError('');

            try {

                const res = await api.get(
                    `/events/${id}`
                );

                const event = res.data;

                setForm({
                    title: event.title,
                    description: event.description,
                    date: event.date.slice(0, 10),
                    location: event.location,
                    category: event.category,
                
                });

            } catch (err) {

                setNotFound(true);

                setError(
                    err.response?.data?.message
                    || 'Impossible de charger cet événement'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchEvent();

    }, [id]);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setSaving(true);

        try {

            await api.put(`/events/${id}`, form);

            const res = await api.get('/events');

            dispatch(setEvents(res.data.events));

            navigate('/admin/events');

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

    if (notFound) return <p className="error">{error}</p>;

    return (

        <div>

            <Link to="/admin/events">
                ← Retour aux événements
            </Link>

            <h1>Modifier un événement</h1>

            {error && (
                <p className="error">{error}</p>
            )}

            <EventForm
                form={form}
                setForm={setForm}
                onSubmit={handleSubmit}
                buttonText="Enregistrer les modifications"
                loading={saving}
            />

        </div>
    );
}