// import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { useContext } from 'react';
// import { Provider as MovieProvider } from "./context/movieContext";
import { Context as MovieContext } from './context/movieContext';
import { Context as AuthContext } from './context/authContext';

import { useNavigate } from 'react-router';
import AuthForm from './components/authForm';
import useLocalStorage from './hooks/useLocalStorage';

function App() {
    const { logIn, state } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogIn = async (payload) => {
        try {
            await logIn(payload);
            navigate('/movies');
        } catch (err) {
            console.error('Login failed', err);
        }
    };

    return (
        <div className="bg-dark p-md-4 px-lg-5 py-sm-2 min-vh-100 d-flex justify-content-center align-items-center">
            <div className="text-center">
                <AuthForm onSubmit={handleLogIn} />
                {state.error ? (
                    <h6 style={{ color: 'red' }}>Something went wrong</h6>
                ) : null}
            </div>
        </div>
    );
}

export default App;
