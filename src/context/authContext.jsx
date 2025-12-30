import createDataContext from './index';
import auth from '../api/authApi';

const tokenFromStorage = localStorage.getItem('token');

const initState = {
    token: null,
    isAuthenticated: tokenFromStorage ? true : false,
    isLoading: false,
    error: null,
    data: {},
};

const authReducer = (state, action) => {
    switch (action.type) {
        case 'AUTH_START':
            return { ...state, isLoading: true, error: null };
        case 'SIGN_IN':
            // console.log("SIGN_IN token: ", action.payload);

            localStorage.setItem('token', JSON.stringify(action.payload.token));
            return {
                ...state,
                token: action.payload.token,
                isAuthenticated: true,
                isLoading: false,
                error: null,
                data: action.payload.data,
            };
        case 'SIGN_UP':
            localStorage.setItem('token', JSON.stringify(action.payload.token));

            return {
                ...state,
                token: action.payload.token,
                isAuthenticated: true,
                isLoading: false,
                error: null,
                data: action.payload.data,
            };
        case 'SIGN_OUT':
            localStorage.removeItem('token');
            // console.log('signing out');
            return {};
        case 'AUTH_ERROR':
            return {
                ...state,
                token: null,
                isAuthenticated: false,
                isLoading: false,
                error: action.payload,
            };
        default:
            return state;
    }
};
const logIn =
    (dispatch) =>
    async ({ email, password, mode }) => {
        dispatch({ type: 'AUTH_START' });

        try {
            const endpoint = `/${mode}`;
            //
            const response = await auth.post(endpoint, { email, password });
            //
            dispatch({
                type: mode === 'signin' ? 'SIGN_IN' : 'SIGN_UP',
                payload: {
                    token: response.data.token,
                    data: JSON.parse(response.config.data),
                },
            });
        } catch (error) {
            dispatch({ type: 'AUTH_ERROR', payload: error });
        }
    };
const logOut = (dispatch) => (payload) => {
    console.log('log out');
    dispatch({ type: 'SIGN_OUT' });
};

export const { Context, Provider } = createDataContext(
    authReducer,
    { logIn, logOut },
    initState
);
