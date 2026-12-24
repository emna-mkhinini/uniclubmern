import { Link } from 'react-router-dom';

export default function Header({ titre, sousTitre }) {

    return (

        <header className="header">

            <small>VIE UNIVERSITAIRE</small>

            <h1>{titre}</h1>

            <p>{sousTitre}</p>

            <Link to="/events" className="btn-light">
                Découvrez les événements
            </Link>

        </header>

    );
}