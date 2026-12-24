export default function ProfileForm({

    form,
    setForm,
    onSubmit,
    buttonText,
    loading

}) {

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({

            ...prev,

            [name]: value

        }));
    };

    return (

        <form
            className="personal-form"
            onSubmit={onSubmit}
        >

            <div className="profile-fields">

                <div className="form-group">

                    <label htmlFor="telephone">
                        Téléphone
                    </label>

                    <input
                        id="telephone"
                        type="tel"
                        name="telephone"
                        value={form.telephone}
                        onChange={handleChange}
                        placeholder="Votre numéro"
                        pattern="[0-9]{8}"
                        maxLength={8}
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="specialite">
                        Spécialité
                    </label>

                    <input
                        id="specialite"
                        type="text"
                        name="specialite"
                        value={form.specialite}
                        onChange={handleChange}
                        placeholder="Ex : Data Science"
                    />

                </div>

            </div>

            <div className="form-group">

                <label htmlFor="bio">
                    À propos de moi
                </label>

                <textarea
                    id="bio"
                    name="bio"
                    value={form.bio}
                    onChange={handleChange}
                    placeholder="Présentez-vous en quelques mots..."
                    maxLength={200}
                    rows={5}
                />

                <small className="bio-counter">

                    {form.bio.length}/200 caractères

                </small>

            </div>

            <div className="personal-form-actions">

                <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                >

                    {loading
                        ? 'Enregistrement...'
                        : buttonText}

                </button>

            </div>

        </form>
    );
}