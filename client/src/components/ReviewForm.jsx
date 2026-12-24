export default function ReviewForm({
    form,
    setForm,
    onSubmit,
    editing,
    saving,
    onCancel
}) {

    return (

        <form
            className="review-form"
            onSubmit={onSubmit}
        >

            <h3>
                {editing
                    ? 'Modifier mon avis'
                    : 'Donner mon avis'}
            </h3>

            <label>Note :</label>

            <div className="stars">

                {[1, 2, 3, 4, 5].map(note => (

                    <button
                        key={note}
                        type="button"
                        className={
                            note <= form.rating
                                ? 'star selected'
                                : 'star'
                        }
                        onClick={() => setForm(prev => ({
                            ...prev,
                            rating: note
                        }))}
                    >
                        ★
                    </button>

                ))}

                <span>{form.rating}/5</span>

            </div>

            <label>Commentaire :</label>

            <textarea
                value={form.comment}
                onChange={e => setForm(prev => ({
                    ...prev,
                    comment: e.target.value
                }))}
                placeholder="Donnez votre avis..."
                rows={4}
                required
            />

            <button
                type="submit"
                className="btn"
                disabled={saving}
            >

                {saving
                    ? 'Enregistrement...'
                    : editing
                        ? 'Modifier mon avis'
                        : 'Publier mon avis'}

            </button>

            {editing && (

                <button
                    type="button"
                    className="btn-back"
                    onClick={onCancel}
                    disabled={saving}
                >
                    Annuler
                </button>

            )}

        </form>
    );
}