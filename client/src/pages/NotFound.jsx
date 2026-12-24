import { useNavigate } from 'react-router-dom';

export default function NotFound() {

    const navigate = useNavigate();

    return (

        <div className="not-found">

            <h1>404</h1>

            <h2>Page introuvable</h2>

            <p>
                La page que vous recherchez n'existe pas.
            </p>

            <button
                className="btn"
                onClick={() => navigate('/')}
            >
                Retour à l'accueil
            </button>

        </div>
    );
}