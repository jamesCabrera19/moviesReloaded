import { Navigate, Outlet } from 'react-router';
import { Context as AuthContext } from '../context/authContext';
import { useContext } from 'react';

function ProtectedRoute() {
    const {
        state: { isAuthenticated },
    } = useContext(AuthContext);

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
