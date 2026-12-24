import { useSelector } from 'react-redux';

import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute({ admin = false }) {

    const { user, token } = useSelector(
        (state) => state.auth
    );

    if (!user || !token) {

        return <Navigate to="/login" replace />;
    }

    if (admin && user.role !== 'admin') {

        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}