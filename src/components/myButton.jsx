import Button from "react-bootstrap/Button";

const MyButton = ({ onClick, title, disable }) => {
    return (
        <Button variant="light" onClick={onClick} disable={disable}>
            {title}
        </Button>
    );
};

const Buttons = ({ addMovie, removeMovie, movie }) => {
    return (
        <div
            style={{
                display: "flex",
                width: "100%",
                justifyContent: "space-evenly",
                marginTop: 20,
                marginBottom: 20,
            }}
        >
            <MyButton
                title="Add to Movies"
                onClick={() => addMovie(movie)}
                disable={false}
            />

            <MyButton
                title="Add to Watch Next"
                onClick={() => removeMovie(movie.id)}
                disable={false}
            />
        </div>
    );
};

export { Buttons, MyButton };
