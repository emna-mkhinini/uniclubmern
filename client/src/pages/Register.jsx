
import { useState } from 'react';

import { Link, useNavigate } from 'react-router-dom';

import { useDispatch } from 'react-redux';

import api from '../services/api';

import { loginSuccess } from '../redux/authSlice';

export default function Register() {

    const [name, setName] = useState('');

    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

    const [confirmPassword, setConfirmPassword] =
        useState('');

    const [error, setError] = useState('');

    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] =
        useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const dispatch = useDispatch();

    const navigate = useNavigate();


    // Inscription

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError('');

        if (password !== confirmPassword) {

            setError(
                'Les mots de passe ne correspondent pas'
            );

            return;
        }

        if (password.length < 6) {

            setError(
                'Le mot de passe doit contenir au moins 6 caractères'
            );

            return;
        }

        setLoading(true);

        try {

            const res = await api.post('/users/register', {

                name,
                email,
                password

            });

            const { token, ...user } = res.data;

            dispatch(loginSuccess({ token, user }));

            navigate('/events');

        } catch (err) {

            setError(
                err.response?.data?.message
                || "Impossible de créer le compte"
            );

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="login-page register-page">

            <div className="login-layout">

                {/* Partie gauche : image */}

                <div className="login-image">

                    <div className="login-image-content">

                        <h2>UniClub.</h2>

                        <h1>
                            Votre aventure commence ici.
                        </h1>

                        <p>
                            Rejoignez notre communauté,
                            découvrez les événements
                            et développez vos compétences.
                        </p>

                    </div>

                </div>


                {/* Partie droite : formulaire */}

                <div className="login-content">

                    <Link to="/" className="login-logo">
                        UniClub.
                    </Link>

                    <h1>Créer un compte</h1>

                    <p className="login-subtitle">
                        Rejoignez la communauté UniClub.
                    </p>

                    {error && (
                        <p className="error">{error}</p>
                    )}

                    <form
                        className="login-form"
                        onSubmit={handleSubmit}
                    >

                        {/* Nom complet */}

                        <div className="form-group">

                            <label htmlFor="name">
                                Nom complet
                            </label>

                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                                placeholder="Votre nom complet"
                                autoComplete="name"
                                required
                            />

                        </div>


                        {/* Adresse email */}

                        <div className="form-group">

                            <label htmlFor="email">
                                Adresse e-mail
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                placeholder="exemple@email.com"
                                autoComplete="email"
                                required
                            />

                        </div>


                        {/* Mot de passe */}

                        <div className="form-group">

                            <label htmlFor="password">
                                Mot de passe
                            </label>

                            <div className="login-password">

                                <input
                                    id="password"
                                    type={
                                        showPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    placeholder="Votre mot de passe"
                                    autoComplete="new-password"
                                    minLength={6}
                                    required
                                />

                                <button
                                    type="button"
                                    className="show-password"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    {showPassword
                                        ? 'Masquer'
                                        : 'Afficher'}
                                </button>

                            </div>

                            <small className="password-hint">
                                Minimum 6 caractères
                            </small>

                        </div>


                        {/* Confirmation du mot de passe */}

                        <div className="form-group">

                            <label htmlFor="confirmPassword">
                                Confirmer le mot de passe
                            </label>

                            <div className="login-password">

                                <input
                                    id="confirmPassword"
                                    type={
                                        showConfirmPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
                                    placeholder="Confirmez votre mot de passe"
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="show-password"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                >
                                    {showConfirmPassword
                                        ? 'Masquer'
                                        : 'Afficher'}
                                </button>

                            </div>

                        </div>


                        {/* Bouton inscription */}

                        <button
                            type="submit"
                            className="btn-login-submit"
                            disabled={loading}
                        >

                            {loading
                                ? 'Inscription...'
                                : 'Créer mon compte'}

                        </button>

                    </form>

                    <div className="login-divider"></div>

                    <p className="login-register-link">

                        Déjà un compte ?{' '}

                        <Link to="/login">
                            Se connecter
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}
