import { movieRecommendations } from '../utils/recommendationSystem';
import { useContext } from 'react';
import { MovieSections } from '../components/movieSection';
import { Context as MyMovieContext } from '../context/myMovieHandlerContext';
import { Context as MovieContext } from '../context/movieContext';
import Navbar from '../components/navbar';

const App = () => {
    const { state } = useContext(MyMovieContext); //
    const {
        state: { movies, tvShows },
    } = useContext(MovieContext); //

    // movieRecommendations;
    const recommendationsList = movieRecommendations(
        state.myMovies,
        movies,
        tvShows
    ).filter((movie) => movie.score >= 2);

    // o(n) version
    const f = (recommendedMovies, myMovieList) => {
        const myMovieIds = new Set(myMovieList.map((m) => m.id));
        return recommendedMovies.filter((movie) => !myMovieIds.has(movie.id));
    };

    // o(n^2) version
    // const filterResults = (recommendedMovies, myMovieList) => {
    //     const uniqueMovies = [];

    //     for (let i = 0; i < recommendedMovies.length; i++) {
    //         const recMovie = recommendedMovies[i];
    //         let check = false;

    //         for (let j = 0; j < myMovieList.length; j++) {
    //             const movie = myMovieList[j];

    //             // check for duplicates
    //             if (recMovie.id === movie.id) {
    //                 check = true;
    //                 break; // exist early and move to the next recMovie
    //             }
    //         }

    //         if (!check) {
    //             uniqueMovies.push(recMovie);
    //         }
    //     }

    //     return uniqueMovies;
    // };

    const recList = f(recommendationsList, state.myMovies);
    return (
        <div className="bg-dark p-md-4 px-lg-5 py-sm-2 min-vh-100">
            <Navbar />

            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            ></div>

            {state.myMovies.length ? (
                <div>
                    <MovieSections
                        section={'My Movies'}
                        movieList={state.myMovies}
                        showSection={true}
                        // key={movie.id}
                    />
                </div>
            ) : (
                <h4 className="text-light text-center">
                    You haven’t added any movies yet
                </h4>
            )}
            {state.watchLaterMovies.length ? (
                <div>
                    <MovieSections
                        section={'Watchlist'}
                        movieList={state.watchLaterMovies}
                        showSection={true}
                    />
                </div>
            ) : null}

            {recList.length ? (
                <div style={{}}>
                    <MovieSections
                        section={'Recommendations'}
                        movieList={recList}
                        showSection={true}
                    />
                </div>
            ) : null}
        </div>
    );
};

const MyMovies = () => {
    return <App />;
};

export default MyMovies;
