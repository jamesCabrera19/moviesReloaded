import { useEffect, useState } from 'react';
import movieApi from '../api/index';

export default (id, mediaType) => {
    const [data, setData] = useState({
        videos: [],
        reviews: [],
        images: [],
        cast: [],
    });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // check
        if (!id) return;

        const abortController = new AbortController();
        const signal = abortController.signal;

        setIsLoading(true);
        setError(null);

        // console.log(mediaType);
        const endpoints = [
            `/${mediaType}/${id}/videos`,
            `/movie/${id}/reviews`,
            `/${mediaType}/${id}/images`,
            `/${mediaType}/${id}/credits`,
        ];

        const fetchData = async () => {
            try {
                const res = [];
                for (let i = 0; i < endpoints.length; i++) {
                    res.push(await movieApi.get(endpoints[i], { signal }));
                }

                const responseData = res.map(
                    (r) => r.data.results || r.data.backdrops || r.data.cast
                );
                // images: data.backdrops, logos,posters
                // console.log("responseData ", res);

                setData({
                    videos: responseData[0],
                    reviews: responseData[1],
                    images: responseData[2].slice(0, 6),
                    cast: responseData[3],
                });
            } catch (err) {
                if (err.code !== 'ERR_CANCELED') {
                    setError(err);
                }
            } finally {
                setIsLoading(false);
            }
        };
        //
        fetchData();
        //
        return () => abortController.abort();
    }, [id, mediaType]);

    return { data, isLoading, error };
};
