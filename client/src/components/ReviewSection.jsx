import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import ReviewForm from './ReviewForm';
import ReviewCard from './ReviewCard';
import api from '../services/api';

export default function ReviewSection({ event }) {

    const user = useSelector(
        state => state.auth.user
    );

    const eventId = event._id;

    const [reviews, setReviews] = useState([]);

    const [form, setForm] = useState({
        rating: 5,
        comment: ''
    });

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Vérifier la participation

    const isParticipant = !!user &&
        event.participants?.some(participant =>

            (participant._id || participant)
                === user._id

        );

    // Vérifier si un avis existe déjà

    const myReview = user
        ? reviews.find(review =>

            (review.user?._id || review.user)
                === user._id

        )
        : null;

    // Récupérer les avis

    const fetchReviews = async () => {

        setLoading(true);

        try {

            const res = await api.get('/reviews', {

                params: {
                    eventId: eventId
                }

            });

            setReviews(res.data.reviews);

        } catch (err) {

            setError(
                err.response?.data?.message
                || 'Erreur de chargement des avis'
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        fetchReviews();

    }, [eventId]);

    // Réinitialiser le formulaire

    const resetForm = () => {

        setForm({
            rating: 5,
            comment: ''
        });

        setEditingId(null);
    };

    // Préparer la modification

    const handleEdit = (review) => {

        setEditingId(review._id);

        setForm({
            rating: review.rating,
            comment: review.comment
        });

        setError('');
        setSuccess('');
    };

    // Ajouter ou modifier un avis

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!form.comment.trim()) {

            setError('Le commentaire est obligatoire');

            return;
        }

        setSaving(true);
        setError('');
        setSuccess('');

        try {

            if (editingId) {

                await api.put(
                    `/reviews/${editingId}`,
                    form
                );

                setSuccess(
                    'Avis modifié avec succès'
                );

            } else {

                await api.post('/reviews', {

                    ...form,
                    eventId: eventId

                });

                setSuccess(
                    'Avis publié avec succès'
                );
            }

            resetForm();

            await fetchReviews();

        } catch (err) {

            setError(
                err.response?.data?.message
                || "Erreur lors de l'enregistrement"
            );

        } finally {

            setSaving(false);
        }
    };

    // Supprimer un avis

    const handleDelete = async (id) => {

        const confirmation = window.confirm(
            'Voulez-vous supprimer cet avis ?'
        );

        if (!confirmation) return;

        setSaving(true);
        setError('');
        setSuccess('');

        try {

            await api.delete(`/reviews/${id}`);

            setReviews(prev => prev.filter(
                review => review._id !== id
            ));

            if (editingId === id) {
                resetForm();
            }

            setSuccess(
                'Avis supprimé avec succès'
            );

        } catch (err) {

            setError(
                err.response?.data?.message
                || 'Erreur de suppression'
            );

        } finally {

            setSaving(false);
        }
    };

    // Calculer la moyenne des notes

    const average = reviews.length > 0

        ? (
            reviews.reduce(
                (sum, review) => sum + review.rating,
                0
            ) / reviews.length
        ).toFixed(1)

        : null;

    return (

        <section className="review-section">

            <h2>Avis des participants</h2>

            {average !== null ? (

                <div className="average-rating">

                    <strong>★ {average}/5</strong>

                    <span>
                        ({reviews.length} avis)
                    </span>

                </div>

            ) : (

                <p>Aucune note pour le moment.</p>

            )}

            {error && (
                <p className="error">{error}</p>
            )}

            {success && (
                <p className="success">{success}</p>
            )}

            {loading ? (

                <p>Chargement des avis...</p>

            ) : (

                <>

                    {reviews.map(review => (

                        <ReviewCard
                            key={review._id}
                            review={review}
                            currentUser={user}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            saving={saving}
                        />

                    ))}

                    {reviews.length === 0 && (
                        <p>Aucun avis publié.</p>
                    )}

                    {!user && (

                        <p>
                            Connectez-vous pour donner
                            votre avis.
                        </p>

                    )}

                    {user && !isParticipant && !myReview && (

                        <p>
                            Vous devez participer à cet
                            événement pour publier un avis.
                        </p>

                    )}

                    {myReview && !editingId && (

                        <p>
                            Vous avez déjà publié un avis.
                        </p>

                    )}

                    {user && (
                        editingId ||
                        (isParticipant && !myReview)
                    ) && (

                        <ReviewForm
                            form={form}
                            setForm={setForm}
                            onSubmit={handleSubmit}
                            editing={!!editingId}
                            saving={saving}
                            onCancel={resetForm}
                        />

                    )}

                </>

            )}

        </section>
    );
}