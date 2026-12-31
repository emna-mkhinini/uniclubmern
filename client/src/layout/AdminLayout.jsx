import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import { useTheme } from '../context/ThemeContext';
import Footer from '../components/Footer';

export default function AdminLayout() {

    const { theme } = useTheme();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <div className={`app-wrapper ${theme}`}>

            <div className="app-container">

                <div className="admin-layout">

                    <aside className="admin-sidebar">

                        <h2>Administration</h2>

                        <NavLink to="/admin" end>
                            Tableau de bord
                        </NavLink>

                        <NavLink to="/admin/events">
                            Événements
                        </NavLink>

                        <NavLink to="/admin/workshops">
                            Ateliers
                        </NavLink>

                        <NavLink to="/admin/users">
                            Membres
                        </NavLink>

                        <hr />

                        <Link to="/">
                            Retour au site
                        </Link>

                        <button
                            className="btn-logout"
                            onClick={handleLogout}
                        >
                            Déconnexion
                        </button>

                    </aside>

                    <div className="admin-content">
                        <Outlet />
                    </div>

                </div>

            </div>

            <Footer />

        </div>
    );
}