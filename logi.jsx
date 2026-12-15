import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import"../../../styling/pages/Auth/Signup/signup.css";
import Card from "../../components/common_components/Card";

function SignUp() {
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [terms, setTerms] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        const fullName =
            firstName.trim() + " " + lastName.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        const passPattern =
            /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

        if (!passPattern.test(password)) {
            alert(
                "Password must be at least 8 characters long and include both letters and numbers."
            );
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        if (!terms) {
            alert("Please agree to the Terms.");
            return;
        }

        localStorage.setItem(
            "registeredName",
            fullName
        );

        localStorage.setItem(
            "registeredEmail",
            email
        );

        localStorage.setItem(
            "registeredPassword",
            password
        );

        alert("Account created successfully!");

        navigate("/login");
    }

    return (
        <div className="signup-page">

            <Card>

                <form
                    id="registrationForm"
                    onSubmit={handleSubmit}
                >

                    <h1>
                        Create your account
                    </h1>

                    <p>
                        Sign up to access the practice dashboard.
                    </p>

                    <div className="signup-row">

                        <div className="signup-field">
                            <label>
                                First name:
                            </label>

                            <input
                                type="text"
                                id="firstName"
                                placeholder="Enter First Name"
                                value={firstName}
                                onChange={(e) =>
                                    setFirstName(e.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="signup-field">
                            <label>
                                Last Name:
                            </label>

                            <input
                                type="text"
                                id="lastName"
                                placeholder="Enter Last Name"
                                value={lastName}
                                onChange={(e) =>
                                    setLastName(e.target.value)
                                }
                                required
                            />
                        </div>

                    </div>

                    <div className="signup-field">

                        <label>
                            Email Address:
                        </label>

                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="signup-row">

                        <div className="signup-field">

                            <label>
                                Password:
                            </label>

                            <input
                                type="password"
                                id="password"
                                placeholder="Enter Password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="signup-field">

                            <label>
                                Confirm Password:
                            </label>

                            <input
                                type="password"
                                id="confirmPassword"
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                required
                            />

                        </div>

                    </div>

                    <p className="signup-hint">
                        Use at least 8 characters, with letter & number
                    </p>

                    <label className="signup-checkbox">

                        <input
                            type="checkbox"
                            checked={terms}
                            onChange={(e) =>
                                setTerms(e.target.checked)
                            }
                        />

                        <span>
                            I agree to the Terms
                        </span>

                    </label>

                    <button
                        type="submit"
                        id="createAccountBtn"
                    >
                        Create Account
                    </button>

                    <p className="signup-footer">
                        Already have account?{" "}
                        <Link to="/login">
                            Sign in
                        </Link>
                    </p>

                </form>

            </Card>

        </div>
    );
}

export default SignUp;