import { Button } from 'react-bootstrap';
import endpoints from '../utils/endpoints';

const HeroSection = ({ movie, onClick }) => {
    return (
        <div className="d-flex gap-3 p-3 bg-dark text-light rounded align-items-start">
            {/* Poster */}
            <img
                src={endpoints.images + movie.poster}
                alt={movie.title}
                className="rounded shadow"
                style={{
                    width: '200px',
                    flexShrink: 0,
                    cursor: 'pointer',
                }}
            />

            {/* Content */}
            <div className="d-flex flex-column gap-2 flex-grow-1">
                {/* Title */}
                <h4 className="fw-bold mb-0">{movie.title}</h4>

                {/* Meta */}
                <div className="d-flex align-items-center gap-3 small">
                    <span>{movie.releaseDate}</span>
                    <span>⭐ {movie.voteAverage}</span>
                </div>

                {/* Actions */}
                <div className="d-flex gap-2 mt-2">
                    <Button size="m" variant="primary" onClick={onClick}>
                        ▶ Trailer
                    </Button>
                    {/* <Button size="sm" variant="outline-light" onClick={onClick}>
                        Media
                    </Button> */}
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
