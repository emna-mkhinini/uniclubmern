import { useContext, useEffect } from 'react';

import { ThemeContext } from '../context/ThemeContext';
import api from '../services/api';
import { setEvents } from '../redux/eventSlice';
import {
    useSelector,
    useDispatch
} from 'react-redux';

import {
    NavLink,
    useNavigate
} from 'react-router-dom';

import { logout } from '../redux/authSlice';

export default function Navbar() {

    const { theme, toggleTheme } =
        useContext(ThemeContext);

    const totalCount = useSelector(
        (state) => state.events.items.length
    );

    const { user, token } = useSelector(
        (state) => state.auth
    );

    const dispatch = useDispatch();
useEffect(() => {

    const fetchEvents = async () => {

        try {

            const res = await api.get('/events');

            dispatch(setEvents(res.data.events));

        } catch (err) {

            console.error(err);

        }
    };

    fetchEvents();

}, [dispatch]);
    const navigate = useNavigate();

    const handleLogout = () => {

        dispatch(logout());

        navigate('/login');
    };

    return (

        <nav className="navbar">

            <NavLink to="/" className="logo">
                UniClub.
            </NavLink>

            <div className="nav-links">

                <NavLink to="/" end>
                    Accueil
                </NavLink>

              <NavLink to="/events">
    Événements {user && token && `(${totalCount})`}
</NavLink>

                <NavLink to="/workshops">
                    Ateliers
                </NavLink>
                {user && (
                    <NavLink to="/my-events">
                      Mes événements
                    </NavLink>
                )}
                {user && (

    <NavLink to="/my-profile">
        Mon profil
    </NavLink>

)}

            </div>

            <div className="nav-auth">

                {user && token ? (

                    <>

                    

                        {user.role === 'admin' && (
                            <NavLink
                            to="/admin"
                            className="role-admin"
                          >
                            Administration
                          </NavLink>

                        )}

                        <button
                            className="btn-logout"
                            onClick={handleLogout}
                        >
                            Déconnexion
                        </button>

                    </>

                ) : (

                    <>

                        <NavLink to="/login">
                            Connexion
                        </NavLink>

                        <NavLink
                            to="/register"
                            className="btn-register"
                        >
                            Inscription
                        </NavLink>

                    </>

                )}

                <button
                    className="btn-theme-toggle"
                    onClick={toggleTheme}
                >
                    {theme === 'light'
                        ? 'dark'
                        : 'light'}
                </button>

            </div>

        </nav>
    );
}