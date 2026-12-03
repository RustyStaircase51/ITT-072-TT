
import { useState } from "react";
import supabase from "../supabase-client";


function Auth() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    async function handleLogin(event) {
        event.preventDefault();

        setError("");

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            setError(error.message);
        }
    }

    return (
        <section>
            <h2>Login to Your Personal Library</h2>

            <form onSubmit={handleLogin}>
                <label>
                    Email:
                    <input
                        type="email"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        required
                    />
                </label>

                <br />

                <label>
                    Password:
                    <input
                        type="password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        required
                    />
                </label>

                <br />

                <button type="submit">
                    Login
                </button>
            </form>

            {error && (
                <p className="error">{error}</p>
            )}
        </section>
    );
}

export default Auth;
