import { Outlet } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import { useTheme } from '../context/ThemeContext';

export default function RootLayout() {

    const { theme } = useTheme();

    return (

        <div className={`app-wrapper ${theme}`}>

            <Navbar />

            <div className="app-container">

                <Outlet />

            </div>

            <Footer />

        </div>
    );
}