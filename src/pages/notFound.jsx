import { Link, useNavigate } from 'react-router';
import { useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

export default function NotFound() {
    const navigate = useNavigate();
    const [token] = useLocalStorage('token');

    useEffect(() => {
        // console.log(value);
        const location = token ? '/movies' : '/';
        // const location = '/';
        const timer = setTimeout(() => navigate(location), 3000);
        return () => clearTimeout(timer);
    }, [navigate, token]);

    return (
        <div className="d-flex flex-column justify-content-center align-items-center vh-100 text-center bg-dark text-light">
            <h1 className="display-1 fw-bold">404</h1>
            <p className="fs-4 mb-4">Page not found</p>

            <Link to="/" className="btn btn-primary">
                Go Home
            </Link>
        </div>
    );
}
