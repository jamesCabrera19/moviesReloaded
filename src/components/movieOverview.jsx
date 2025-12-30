import endpoints from "../utils/endpoints";
const MovieOverview = ({ movie }) => {
    return (
        <div className="text-light">
            <h3 className="fw-bold mb-3">
                {movie.title}
                <span className="text"> ({movie.releaseDate})</span>
            </h3>

            <div className="mb-4">
                <h5 className="fw-semibold">Overview</h5>
                <p className="text-light">{movie.description}</p>
            </div>

            <div className="mb-4">
                <h5 className="fw-semibold">Starring</h5>
                <div
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "nowrap",
                        gap: "12px",
                        padding: "10px",
                        scrollbarWidth: "none",
                        overflowY: "hidden",
                    }}
                >
                    {movie.cast.map((a) => (
                        <div key={a.credit_id}>
                            <img
                                src={endpoints.images + a.profile_path}
                                alt={a.character}
                                className="rounded-circle shadow-sm"
                                style={{
                                    width: "100px",
                                    height: "100px",
                                    objectFit: "cover",
                                }}
                            />
                            <p className="text-light-emphasis">{a.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MovieOverview;
