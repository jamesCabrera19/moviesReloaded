import createDataContext from './index';
import movieApi from '../api/index';
import endpoints from '../utils/endpoints';

const initState = {
    movies: [],
    tvShows: [],
    isLoading: false,
};

const movieDataReducer = (state, action) => {
    switch (action.type) {
        case 'LOADING':
            return { ...state, isLoading: true };

        case 'LOAD_DATA': {
            // extract data from payload
            const [movies, tvShows] = action.payload;
            return {
                ...state,
                movies,
                tvShows,
                isLoading: false,
            };
        }

        default:
            return state;
    }
};

const fetchData = (dispatch) => async (payload) => {
    dispatch({ type: 'LOADING' });

    try {
        const ENDPOINTS = [
            endpoints.movieEndpoint + payload,
            endpoints.tvShowEndpoint + payload,
        ];

        const responses = await Promise.all(
            ENDPOINTS.map((endpoint) => movieApi.get(endpoint))
        );

        const responseData = responses.map((res) => res.data.results);

        dispatch({ type: 'LOAD_DATA', payload: responseData });
    } catch (error) {
        console.log('something went wrong');
    }
};

const setLoading = (dispatch) => () => {
    dispatch({ type: 'LOADING' });
};
const loadData = (dispatch) => (payload) => {
    dispatch({ type: 'LOAD_DATA', payload: payload });
};

export const { Context, Provider } = createDataContext(
    movieDataReducer,
    {
        fetchData,
        setLoading,
        loadData,
    }, // action Functions
    initState // init STATE
);
