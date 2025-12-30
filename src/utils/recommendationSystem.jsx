// Extract all genre IDs from an array of movies/shows
const getUniqueGenres = (items) => {
    const genres = [];
    for (let i = 0; i < items.length; i++) {
        genres.push(...items[i].genre_ids);
    }
    return genres;
};

// Filter an array using a Set
const filterBySet = (array, set) => array.filter((el) => set.has(el));

// Curried function → returns a scorer fn for a given user's genre set
const getRecommendations = (userGenresSet) => (items) => {
    return items.map((item) => {
        const matchedGenres = filterBySet(item.genre_ids, userGenresSet);

        return {
            ...item,
            score: matchedGenres.length, // number of matches
        };
    });
};

// Main recommendation function: combine movie + tv show recommendations
const movieRecommendations = (userMovies, movies, tvShows) => {
    // Convert user-selected genres → Set for fast lookup
    const userGenresSet = new Set(getUniqueGenres(userMovies));

    // Create recommendation scorer
    const recommend = getRecommendations(userGenresSet);

    // Apply scoring to both arrays
    const movieScores = recommend(movies);
    const tvShowScores = recommend(tvShows);

    // Combine
    return [...movieScores, ...tvShowScores];
};

export { movieRecommendations };
