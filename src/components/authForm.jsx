import { useRef, useState } from "react";

function AuthForm({ onSubmit }) {
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const confirmPasswordRef = useRef(null);
    const nameRef = useRef(null);

    const [isSignUp, setIsSignUp] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = {
            email: emailRef.current.value,
            password: passwordRef.current.value,
            mode: isSignUp ? "signup" : "signin",
        };

        if (isSignUp) {
            data.name = nameRef.current.value;
            data.confirmPassword = confirmPasswordRef.current.value;
            data.joined = new Date(); // capture join date
        }

        // console.log(isSignUp ? 'SIGN UP' : 'SIGN IN', data);
        onSubmit(data);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-dark p-4 rounded text-light"
            style={{ width: "320px" }}
        >
            <h5 className="text-center mb-3">
                {isSignUp ? "Create Account" : "Sign In"}
            </h5>

            {isSignUp && (
                <div className="mb-3">
                    <input
                        type="text"
                        ref={nameRef}
                        placeholder="Name"
                        required
                        className="form-control"
                    />
                </div>
            )}

            <div className="mb-3">
                <input
                    type="email"
                    ref={emailRef}
                    placeholder="Email"
                    required
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <input
                    type="password"
                    ref={passwordRef}
                    placeholder="Password"
                    required
                    className="form-control"
                />
            </div>

            {isSignUp && (
                <div className="mb-3">
                    <input
                        type="password"
                        ref={confirmPasswordRef}
                        placeholder="Confirm Password"
                        required
                        className="form-control"
                    />
                </div>
            )}

            <button type="submit" className="btn btn-primary w-100 mb-2">
                {isSignUp ? "Create Account" : "Sign In"}
            </button>

            <button
                type="button"
                className="btn btn-link w-100 text-decoration-none"
                onClick={() => setIsSignUp((prev) => !prev)}
            >
                {isSignUp
                    ? "Already have an account? Sign in"
                    : "Don’t have an account? Create one"}
            </button>
        </form>
    );
}

export default AuthForm;
