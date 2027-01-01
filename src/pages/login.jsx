import { Link, useNavigate } from "react-router";
import InputField from "../components/inputfield";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../context/authSlice";
import { findUser, saveCurrentUser } from "../services/local_storage.js";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();

        setEmailError("");
        setPasswordError("");

        if (!email.trim()) {
            setEmailError("Please enter your email.");
            return;
        }

        if (!password) {
            setPasswordError("Please enter your password.");
            return;
        }

        const user = findUser(email.trim());

        if (!user) {
            setEmailError("No account found with this email.");
            return;
        }

        if (user.password !== password) {
            setPasswordError("Incorrect password.");
            return;
        }

        const loggedInUser = {
            fullName: user.fullName,
            email: user.email
        };

        saveCurrentUser(loggedInUser);

        // Update Redux authentication state
        dispatch(login(loggedInUser));

        navigate("/dashboard");
    };

    return (
        <div className="min-h-screen w-screen bg-background flex items-center justify-center">
            <form onSubmit={handleSubmit}>
                <div className="bg-surface p-10 rounded-xl shadow-lg">
                    <header className="mb-6">
                        <h1 className="text-2xl font-bold text-[#1E293B] text-center">
                            Welcome Back
                        </h1>

                        <p className="text-center text-sm text-[#627188] mt-2">
                            Manage your expenses with ease and convenience!
                        </p>
                    </header>

                    <div className="space-y-4">
                        <InputField
                            label="Email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setEmailError("");
                            }}
                            error={emailError}
                        />

                        <InputField
                            label="Password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setPasswordError("");
                            }}
                            error={passwordError}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors mt-2"
                    >
                        Login
                    </button>

                    <p className="text-center text-sm text-slate-600 mt-6">
                        Already have an account?{" "}
                        <Link
                            to="/register"
                            className="text-primary font-semibold hover:underline"
                        >
                            create account
                        </Link>
                    </p>
                </div>
            </form>
        </div>
    );
}

export default Login;