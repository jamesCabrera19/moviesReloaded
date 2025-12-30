import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import endpoints from "../utils/endpoints";
import { useNavigate, Navigate } from "react-router";

import { findMovie } from "../context/myMovieHandlerContext";

function ImageModal({
    show,
    onHide,
    movie,
    addMovie,
    myMovies,
    watchLater,
    deleteMovie,
}) {
    const navigate = useNavigate();

    if (!movie) return null;

    const isInMyMovies = findMovie(myMovies, movie.id);
    const isInWatchLater = findMovie(watchLater, movie.id);

    const buttonList = [
        {
            key: "myMovies",
            isInList: isInMyMovies,
            addText: "Add to Movies",
            deleteText: "Delete from My Movies",
        },
        {
            key: "watchLaterMovies",
            isInList: isInWatchLater,
            addText: "Add to Watch Later",
            deleteText: "Delete from Watch Later",
        },
    ];

    let mediaType = movie.title === undefined ? "tv" : "movie";
    if (mediaType !== "movie" && mediaType !== "tv") {
        return <Navigate to="/" replace />;
    }

    // console.log(movie.title === undefined ? "tv" : "movie");
    return (
        <Modal
            show={show}
            onHide={onHide}
            size="lg"
            centered
            style={{ backgroundColor: "#2125293d", borderRadius: 10 }}
        >
            <Modal.Body
                style={{
                    backgroundColor: "#212529",
                }}
            >
                <div
                    style={{
                        borderRadius: 10,
                        display: "flex",
                        justifyContent: "center",
                        marginTop: 20,
                    }}
                >
                    {/* <NavLink to={`/movie_landing/${movie.id}`} end> */}
                    <img
                        src={endpoints.images + movie.poster_path}
                        alt={movie.title || movie.name}
                        className="img-fluid rounded shadow-sm"
                        style={{ cursor: "pointer" }}
                        onClick={() =>
                            navigate(`/movie_landing/${mediaType}/${movie.id}`)
                        }
                    />
                    {/* </NavLink> */}
                </div>

                <div style={{ marginTop: 20, color: "#d4d4d4" }}>
                    <p>{movie.overview}</p>
                </div>
                <div
                    style={{
                        display: "flex",
                        width: "100%",
                        justifyContent: "space-evenly",
                        marginTop: 20,
                        marginBottom: 20,
                    }}
                >
                    {buttonList.map(
                        ({ key, isInList, addText, deleteText }) => (
                            <Button
                                key={key}
                                variant="light"
                                onClick={() =>
                                    isInList
                                        ? deleteMovie(movie.id, key)
                                        : addMovie(movie, key)
                                }
                            >
                                {isInList ? deleteText : addText}
                            </Button>
                        )
                    )}
                </div>
            </Modal.Body>
        </Modal>
    );
}

export { ImageModal };
