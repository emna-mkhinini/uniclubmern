export default function ReviewCard({
    review,
    currentUser,
    onEdit,
    onDelete,
    saving
}) {

    const authorId = review.user?._id || review.user;

    const isOwner =
        currentUser?._id === authorId;

    const isAdmin =
        currentUser?.role === 'admin';

    return (

        <div className="review-card">

            <div className="review-header">

                <strong>
                    {review.user?.name || 'Utilisateur'}
                </strong>

                <span className="review-rating">

                    {'★'.repeat(review.rating)}

                    {'☆'.repeat(5 - review.rating)}

                </span>

            </div>

            <p>{review.comment}</p>

            <small>
                {new Date(
                    review.createdAt
                ).toLocaleDateString('fr-FR')}
            </small>

            <div className="review-actions">

                {isOwner && (

                    <button
                        className="btn-back"
                        onClick={() => onEdit(review)}
                        disabled={saving}
                    >
                        Modifier
                    </button>

                )}

                {(isOwner || isAdmin) && (

                    <button
                        className="btn-leave"
                        onClick={() => onDelete(review._id)}
                        disabled={saving}
                    >
                        Supprimer
                    </button>

                )}

            </div>

        </div>
    );
}