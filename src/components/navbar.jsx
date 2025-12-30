import { NavLink } from 'react-router';

function Navbar() {
    return (
        <nav
            // className="bg-dark text-light d-flex gap-3 p-3 shadow-sm"
            className="navbar navbar-expand-lg navbar-dark  text-light d-flex gap-3 p-3 shadow-sm"
            style={{
                backgroundColor: 'transparent',
                // backdropFilter: 'blur(10px)',
                position: 'sticky',
                top: 0,
                zIndex: 100,
            }}
        >
            <NavLink to="/movies" className="btn btn-outline-light">
                Movies
            </NavLink>

            <NavLink to="/my_movies" className="btn btn-outline-light">
                My Movies
            </NavLink>

            <NavLink to="/profile" className="btn btn-outline-light">
                Profile
            </NavLink>
        </nav>
    );
}

export default Navbar;
