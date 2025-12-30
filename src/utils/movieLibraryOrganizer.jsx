import { genres } from './movieGenres';
export default class MovieLibraryOrganizer {
    constructor(movies) {
        this.movies = movies;
    }

    librarySize() {
        return this.movies.length;
    }
    // librarySize(arr) {
    //     return this.arr.length;
    // }

    getAll() {
        return this.movies;
    }

    findById(id) {
        return this.movies.find((movie) => movie.id === id) || null;
    }

    findByTitle(title) {
        return this.movies.find((movie) => movie.title === title) || null;
    }

    sortByPopularity() {
        return [...this.movies].sort((a, b) => b.vote_average - a.vote_average);
    }
    getRandomMovie() {
        let i = Math.floor(Math.random() * this.librarySize());
        return this.movies[i];
    }

    getMovieGenre(genre_ids) {
        const id = genre_ids[0]; // only find one

        let genre = '';
        for (let i = 0; i < genres.length; i++) {
            const c = genres.id[i];
            if (c === id) {
                genre = genres.name[i];
                break;
            }
        }
        return genre;
    }
    getMoviesByGenre() {
        const genreMap = {};

        for (let i = 0; i < genres.length; i++) {
            const c = genres[i]; //id,name
            if (!genres[c.id]) {
                genreMap[c.id] = {
                    genre_id: c.id,
                    genre_name: c.name,
                    genre_movies: [],
                };
            }
        }

        for (let i = 0; i < this.movies.length; i++) {
            const movie = this.movies[i];

            for (let j = 0; j < movie.genre_ids.length; j++) {
                const genreId = movie.genre_ids[j];

                if (genreMap[genreId]) {
                    genreMap[genreId].genre_movies.push(movie);
                }
            }
        }

        return Object.values(genreMap);
    }
}
