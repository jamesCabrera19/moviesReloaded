import { useContext, useEffect } from 'react';
import { Context as MovieContext } from '../context/movieContext';
//
import MovieLibraryOrganizer from '../utils/movieLibraryOrganizer';
import { MovieSections } from '../components/movieSection';

import Navbar from '../components/navbar';

const App = ({ theMovies, theTvShows }) => {
    // const { state } = useContext(MovieContext);

    // movies
    const movies = new MovieLibraryOrganizer(theMovies);
    const genres = movies.getMoviesByGenre();
    const mainMovie = movies.getRandomMovie();

    // // tv shows
    const tvShows = new MovieLibraryOrganizer(theTvShows);
    const allShows = tvShows.getAll();
    // const mainTVShow = tvShows.getRandomMovie();

    return (
        <div
            style={{ backgroundColor: '#212529' }}
            className="bg-dark p-md-4 px-lg-5 py-sm-2"
        >
            <Navbar />
            <MovieSections
                section={''} // no section name needed here
                showSection={false}
                movieList={[mainMovie]}
            />
            {/* <h1 style={{ color: 'white' }}>{mainMovie.id}</h1> */}

            {genres?.map((genre) => {
                return (
                    <>
                        {genre.genre_movies.length > 3 ? (
                            <MovieSections
                                key={genre.genre_id}
                                section={genre.genre_name}
                                movieList={genre.genre_movies}
                                showSection={true}
                                findById={movies.findById}
                            />
                        ) : null}
                    </>
                );
            })}

            <MovieSections
                section={'TV Shows'}
                movieList={allShows}
                showSection={true}
            />
        </div>
    );
};

const Movies = () => {
    const {
        fetchData,
        state: { movies, tvShows, isLoading },
    } = useContext(MovieContext);

    useEffect(() => {
        if (!movies.length) {
            fetchData(1); // page number
        }
    }, [movies.length]);

    return (
        <>
            {movies.length > 0 && !isLoading ? (
                <App theMovies={movies} theTvShows={tvShows} />
            ) : (
                <h2>Loading...</h2>
            )}
        </>
    );
};

export default Movies;
