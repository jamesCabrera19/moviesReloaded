import { useParams } from 'react-router';
import { Context as MovieContext } from '../context/movieContext';
import { useContext, useEffect, useState, useMemo, useRef } from 'react';

import HeroSection from '../components/heroSection';
import MovieOverview from '../components/movieOverview';
import MediaSection from '../components/mediaSection';
import ReviewSection from '../components/movieReviewSection';
import useFetchAll from '../hooks/useFetchAll';
import MovieLibraryOrganizer from '../utils/movieLibraryOrganizer';
import Navbar from '../components/navbar';
//
//

const MovieLanding = () => {
    const { id, mediaType } = useParams(); // movie id
    const [movie, setMovie] = useState({});
    const { state } = useContext(MovieContext);

    const section = useRef(null);
    const handleRefNav = (ref) => {
        ref.current.scrollIntoView({ behavior: 'smooth' });
    };

    const tvShowOrganizer = useMemo(
        () => new MovieLibraryOrganizer(state.tvShows),
        [state.tvShows]
    );

    const movieOrganizer = useMemo(
        () => new MovieLibraryOrganizer(state.movies),
        [state.movies]
    );

    const {
        data: { videos, reviews, images, cast },
        isLoading,
        error,
    } = useFetchAll(id, mediaType);

    useEffect(() => {
        const tvShowsFound = tvShowOrganizer.findById(Number(id));
        const movieFound = movieOrganizer.findById(Number(id));
        setMovie(tvShowsFound || movieFound);
    }, [id, tvShowOrganizer, movieOrganizer]);

    const sharedProps = {
        title: movie.title || movie.name,
        releaseDate: movie.release_date || movie.first_air_date,
        voteAverage: movie.vote_average,
        voteCount: movie.vote_count,
        poster: movie.poster_path,
        description: movie.overview,
    };

    return (
        <div className="bg-dark p-md-4 px-lg-5 py-sm-2">
            <Navbar />

            {isLoading && !error ? (
                <h1>Loading...</h1>
            ) : (
                <>
                    <HeroSection
                        movie={{ ...sharedProps }}
                        onClick={() => handleRefNav(section)}
                    />
                    <section>
                        <MovieOverview
                            movie={{
                                ...sharedProps,
                                director: mediaType,
                                writer: 'margie',
                                cast: cast || [],
                            }}
                        />
                    </section>

                    <section ref={section}>
                        <MediaSection
                            movie={{
                                ...sharedProps,
                                trailerUrl: movie.poster, // not used
                                images: images || [], // not used
                                videos: videos,
                            }}
                        />
                    </section>

                    <section>
                        <ReviewSection
                            movie={{
                                voteAverage: sharedProps.voteAverage,
                                voteCount: sharedProps.voteCount,
                                reviews: reviews,
                            }}
                        />
                    </section>
                </>
            )}
        </div>
    );
};

export default MovieLanding;
