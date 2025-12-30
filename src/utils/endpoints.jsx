const endpoints = {
    images: 'https://image.tmdb.org/t/p/w300',
    tvShowEndpoint: '/tv/top_rated?language=en-US&page=', // not based url
    movieEndpoint: '/discover/movie?sort_by=popularity.desc&page=', // not based url
    movieVideos: (id) => `/${id}/videos`,
    movieReviews: (id) => `/movie/${id}/reviews`,
    movieCredits: (id) => `/movie/${id}/credits`,
};
export default endpoints;
