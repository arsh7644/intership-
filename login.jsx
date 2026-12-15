import { useState } from "react";
import "../styling/Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (password.length < 8) {
            alert("Password must be at least 8 characters long.");
            return;
        }

        const storedEmail = localStorage.getItem("registeredEmail");
        const storedPassword = localStorage.getItem("registeredPassword");
        const storedName =
            localStorage.getItem("registeredName") || email.split("@")[0];

        if (email === storedEmail && password === storedPassword) {
            localStorage.setItem("loggedInName", storedName);
            localStorage.setItem("loggedInEmail", email);

            if (rememberMe) {
                localStorage.setItem("rememberMe", "true");
            }

            alert("Login successful!");
        } else {
            alert("Invalid email or password. Please try again.");
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <h1>Welcome Back</h1>
                <p>Sign in to continue to your dashboard</p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Email Address:</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor="password">Password:</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <p>Password must be at least 8 characters long.</p>

                    <label>
                        <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) =>
                                setRememberMe(e.target.checked)
                            }
                        />
                        Remember me
                    </label>

                    <button type="submit">Sign In</button>
                </form>

                <p>
                    Don't have an account?{" "}
                    <a href="/signup">Create Account</a>
                </p>
            </div>
        </div>
    );
}

export default Login;
