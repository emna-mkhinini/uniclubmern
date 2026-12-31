
import { useState } from 'react';

import { useNavigate, Link } from 'react-router-dom';

import { useDispatch } from 'react-redux';

import api from '../services/api';

import { loginSuccess } from '../redux/authSlice';

export default function Login() {

    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

    const [error, setError] = useState('');

    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const dispatch = useDispatch();

    const navigate = useNavigate();


    // Authentification

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError('');

        setLoading(true);

        try {

            const res = await api.post('/users/login', {

                email,
                password

            });

            const { token, ...user } = res.data;

            dispatch(loginSuccess({

                token,
                user

            }));

            // L'admin va vers son tableau de bord, le membre vers les événements
            if (user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/events');
            }

        } catch (err) {

            setError(
                err.response?.data?.message
                || 'Impossible de se connecter'
            );

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="login-page">

            <div className="login-layout">

                {/* Partie gauche : image */}

                <div className="login-image">

                    <div className="login-image-content">

                        <h2>UniClub.</h2>

                        <h1>
                            Connectez-vous.
                            Partagez. Évoluez.
                        </h1>

                        <p>
                            Rejoignez votre communauté
                            universitaire et vivez de
                            nouvelles expériences.
                        </p>

                    </div>

                </div>


                {/* Partie droite : formulaire */}

                <div className="login-content">

                    <Link to="/" className="login-logo">
                        UniClub.
                    </Link>

                    <h1>Bon retour !</h1>

                    <p className="login-subtitle">
                        Connectez-vous à votre espace
                        personnel.
                    </p>

                    {error && (
                        <p className="error">{error}</p>
                    )}

                    <form
                        className="login-form"
                        onSubmit={handleSubmit}
                    >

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
                                    autoComplete="current-password"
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

                        </div>


                        <button
                            type="submit"
                            className="btn-login-submit"
                            disabled={loading}
                        >
                            {loading
                                ? 'Connexion...'
                                : 'Se connecter'}
                        </button>

                    </form>

                    <div className="login-divider"></div>

                    <p className="login-register-link">

                        Pas encore de compte ?{' '}

                        <Link to="/register">
                            S'inscrire
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}
