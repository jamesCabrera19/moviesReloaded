// import { useContext } from 'react';
import movieApi from '../api/index';
import endpoints from '../utils/endpoints';
// import { Context as DataContext } from '../context/movieContext';

export async function movieLoader() {
    // const { fetchData } = useContext(DataContext);

    const ENDPOINTS = [
        endpoints.movieEndpoint + 1,
        endpoints.tvShowEndpoint + 1,
    ];
    const responses = await Promise.all(
        ENDPOINTS.map((endpoint) => movieApi.get(endpoint))
    );
    // const response = await movieApi.get(endpoints.movieEndpoint + 1);
    const responseData = responses.map((res) => res.data.results);
    // const [movies, tvShows] = responseData;

    return responseData;
}
