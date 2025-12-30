import { createBrowserRouter } from 'react-router';

import ProtectedRoute from '../pages/protectedRoute';
import App from '../App';
import Movies from '../pages/movies';
import MovieLanding from '../pages/movieLanding';
import MyMovies from '../pages/myMovies';
import Profile from '../pages/profile';
import NotFound from '../pages/notFound';
// import { movieLoader } from '../utils/dataLoader';

const Router = createBrowserRouter([
    {
        element: <ProtectedRoute />,
        children: [
            {
                path: '/movies',
                element: <Movies />,
                // loader: movieLoader,
            },
            {
                path: '/movie_landing/:mediaType/:id',
                element: <MovieLanding />,
            },
            {
                path: '/my_movies',
                element: <MyMovies />,
            },
            {
                path: '/profile',
                element: <Profile />,
            },
        ],
    },
    {
        path: '/',
        element: <App />,
    },
    {
        path: '*',
        element: <NotFound />,
    },
]);

export default Router;
