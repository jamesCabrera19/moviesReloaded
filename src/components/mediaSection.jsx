import ReactPlayer from 'react-player';
import endpoints from '../utils/endpoints';

// helper function
const sliceVideoArr = (videos) => {
    const videoSlice = [];
    let i = 0;
    while (i < 6) {
        videoSlice.push(videos[i]);
        i++;
    }

    return videoSlice;
};
// components
const VideoPlayer = ({ video }) => {
    return (
        <ReactPlayer
            controls={true}
            src={`https://www.youtube.com/watch?v=${video.key}`}
        />
    );
};

const MediaSection = ({ movie }) => {
    // console.log("movie.images: ", movie.images);
    return (
        <div className="mt-5 text-light">
            <h4 className="fw-bold mb-4">Media</h4>

            {/* Trailer */}
            {movie.videos.length ? (
                <>
                    <div className="mb-4">
                        <h5 className="fw-semibold mb-2">Trailer</h5>

                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'row',
                                flexWrap: 'nowrap',
                                gap: '12px',
                                padding: '10px',
                                scrollbarWidth: 'none',
                                paddingTop: movie.videos.length === 1 ? 50 : 10,
                                overflowX:
                                    movie.videos.length > 1 ? 'auto' : 'hidden',
                                justifyContent:
                                    movie.videos.length === 1
                                        ? 'center'
                                        : 'flex-start',
                            }}
                        >
                            {movie.videos.length > 5
                                ? sliceVideoArr(movie.videos).map(
                                      (video, idx) => (
                                          <VideoPlayer
                                              video={video}
                                              key={idx}
                                          />
                                      )
                                  )
                                : movie.videos.map((video, idx) => (
                                      <VideoPlayer video={video} key={idx} />
                                  ))}
                        </div>
                    </div>
                </>
            ) : null}

            {/* Image Gallery */}
            {movie.images ? (
                <>
                    <div className="mb-4">
                        <h5 className="fw-semibold mb-3">Images</h5>

                        <div className="d-flex gap-3 overflow-auto pb-2">
                            {movie.images?.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={endpoints.images + img.file_path}
                                    alt={movie.title + ' image ' + idx}
                                    className="rounded shadow-sm"
                                    style={{ width: '200px', flexShrink: 0 }}
                                />
                            ))}
                        </div>
                    </div>
                </>
            ) : null}
        </div>
    );
};

export default MediaSection;
