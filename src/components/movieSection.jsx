import { useState, useContext } from "react";

import { Context as MyMovieContext } from "../context/myMovieHandlerContext";

import endpoints from "../utils/endpoints";

import { ImageModal } from "./imageModal";
// import { Buttons } from "./myButton";

//

const MovieSections = ({ section, movieList, showSection }) => {
    const {
        state: { myMovies, watchLaterMovies },
        addToState,
        deleteFromState,
    } = useContext(MyMovieContext);

    const [modalShow, setModalShow] = useState(false);
    const [selectedMovie, setSelectedMovie] = useState(null);

    const openModal = (movie) => {
        setSelectedMovie(movie);
        setModalShow(true);
    };

    const imageModalProps = {
        addMovie: (movie, loc) => addToState(movie, loc),
        deleteMovie: (id, loc) => deleteFromState(id, loc),
        myMovies: myMovies,
        watchLater: watchLaterMovies,
    };

    if (!movieList) {
        return null;
    } else {
        return (
            <div>
                {showSection ? (
                    <h3 style={{ color: "white", marginBottom: "10px" }}>
                        {section}
                    </h3>
                ) : null}

                <div
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "nowrap",
                        gap: "12px",
                        padding: "10px",
                        scrollbarWidth: "none",
                        paddingTop: movieList.length === 1 ? 50 : 10,
                        overflowX: movieList.length > 1 ? "auto" : "hidden",
                        justifyContent:
                            movieList.length === 1 ? "center" : "flex-start",
                    }}
                >
                    {movieList.map((movie) => (
                        <div className="col-4 mb-3" key={movie.id}>
                            <img
                                src={endpoints.images + movie.poster_path}
                                alt={movie.title}
                                className="img-fluid rounded shadow-sm"
                                style={{ cursor: "pointer" }}
                                onClick={() => openModal(movie)}
                            />
                        </div>
                    ))}
                </div>

                <ImageModal
                    show={modalShow}
                    onHide={() => setModalShow(false)}
                    movie={selectedMovie}
                    {...imageModalProps}
                />
            </div>
        );
    }
};

export { MovieSections };
