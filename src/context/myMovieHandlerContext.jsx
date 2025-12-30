import createDataContext from './index';
import auth from '../api/authApi';

const state = {
    myMovies: [],
    watchLaterMovies: [],
};

// action types
const actionTypes = {
    add: 'ADD_MOVIE',
    delete: 'DELETE_MOVIE',
};

export const findMovie = (arr, id) => {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].id === id) {
            return true;
        }
    }
    return false;
};

const movieHandlelerReducer = (state, action) => {
    switch (action.type) {
        case actionTypes.add: {
            // if no movie is found, add it to the state
            const { movie, location } = action.payload;
            const currentList = state[location] ?? [];

            // if no movie is found, add it to the state
            if (!findMovie(currentList, movie.id)) {
                return {
                    ...state,
                    [location]: [...currentList, movie],
                };
            }

            // movie already exists in that list, return original state
            return state;
        }

        case actionTypes.delete:
            //if movie exists delete it
            if (findMovie(state[action.payload.location], action.payload.id))
                return {
                    ...state,
                    [action.payload.location]: state[
                        action.payload.location
                    ].filter((movie) => movie.id !== action.payload.id),
                };
            // return state if no movie is found
            return state;

        default:
            return state;
    }
};
// CRUD OPERATIONS

// movie = {}
const addToState = (dispatch) => (movie, location) => {
    const payload = { movie, location };
    // console.log(movie.id);
    dispatch({ type: actionTypes.add, payload: payload });
};

// id = number
const deleteFromState = (dispatch) => (id, location) => {
    const payload = { id, location };
    dispatch({ type: actionTypes.delete, payload: payload });
};

// const readFromState = () => () => {};

const reducer = movieHandlelerReducer;

export const { Context, Provider } = createDataContext(
    reducer,
    { addToState, deleteFromState }, // action Functions
    state // init STATE
);
