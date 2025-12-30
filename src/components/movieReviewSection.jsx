const ReviewSection = ({ movie }) => {
    return (
        <div className="mt-5 text-light">
            {/* <h4 className="fw-bold mb-4 text-light">Reviews</h4> */}
            {/* Ratings Summary */}
            <div className="mb-4">
                <h5 className="fw-semibold">Rating</h5>
                <h6 className="mb-0 fs-5">
                    ⭐ {movie.voteAverage} / 10
                    <h6 p className="text-light">
                        ({movie.voteCount} votes )
                    </h6>
                </h6>
            </div>
            {/* User Reviews */}
            <div>
                <h5 className="fw-semibold mb-3">User Reviews</h5>
                {movie.reviews?.length > 0 ? (
                    <div className="d-flex flex-column gap-3">
                        {movie.reviews.map((review, idx) => (
                            <div key={idx} className="p-3 bg-secondary rounded">
                                <h6 className="fw-bold mb-1 text-light">
                                    {review.author}
                                </h6>
                                <p className="mb-1 text-dark">
                                    {review.content}
                                </p>
                                <small className="text-light">
                                    ⭐ {review.author_details.rating}/10
                                </small>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-muted">No reviews available.</p>
                )}
            </div>
        </div>
    );
};

export default ReviewSection;
