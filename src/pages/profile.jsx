import { useContext } from 'react';
import { Context as AuthContext } from '../context/authContext';
import { Context as MovieContext } from '../context/myMovieHandlerContext';
import Navbar from '../components/navbar';

const App = () => {
    const { state } = useContext(MovieContext);

    const {
        state: { data, isAuthenticated },
        logOut,
    } = useContext(AuthContext);

    const user = {
        name: data.name,
        email: data.email,
        avatar: 'https://i.pravatar.cc/150?img=12',
        joined: new Date(data.joined),
        lastLogin: 'Today',
        stats: {
            moviesSaved: state.myMovies.length || 0,
        },
    };
    const handleLogOut = () => {
        // localStorage.clear();
        logOut();
    };

    console.log('isAuthenticated: ', isAuthenticated);
    return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center bg-dark text-light p-4">
            <div
                className="p-4 rounded shadow-lg bg-opacity-25 bg-black"
                style={{ maxWidth: '420px', width: '100%' }}
            >
                {/* Avatar */}
                <div className="text-center mb-3">
                    <img
                        src={user.avatar}
                        alt="avatar"
                        style={{
                            width: '110px',
                            height: '110px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            border: '3px solid rgba(255,255,255,0.3)',
                        }}
                    />
                </div>

                {/* Basic Info */}
                <h3 className="text-center fw-bold mb-1">{user.name}</h3>
                <p className="text-center text-secondary mb-3">{user.email}</p>

                {/* Account Details */}
                <div className="bg-black bg-opacity-25 p-3 rounded mb-3">
                    <h6 className="fw-bold mb-2">Account Details</h6>
                    <p className="mb-1">
                        <span className="fw-semibold">Joined:</span>{' '}
                        {user.joined.toDateString()}
                    </p>
                    <p className="mb-1">
                        <span className="fw-semibold">Last Login:</span>{' '}
                        {user.lastLogin}
                    </p>
                </div>

                {/* Stats Section */}
                <div className="bg-black bg-opacity-25 p-3 rounded mb-3">
                    <h6 className="fw-bold mb-2">Your Stats</h6>
                    <p className="mb-1">
                        🎬 <span className="fw-semibold">Movies Saved:</span>{' '}
                        {user.stats.moviesSaved}
                    </p>
                    {/* <p className="mb-0">
                        <span className="fw-semibold">
                            authenticated? {isAuthenticated ? 'true' : 'false'}
                        </span>
                    </p> */}
                </div>

                {/* Actions */}
                <div className="d-flex flex-column gap-2">
                    <button
                        className="btn btn-outline-danger w-100"
                        onClick={handleLogOut}
                    >
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    );
};

const Profile = () => {
    return (
        <div className="bg-dark p-md-4 px-lg-5 py-sm-2 min-vh-100">
            <Navbar />
            <App />
        </div>
    );
};

export default Profile;
