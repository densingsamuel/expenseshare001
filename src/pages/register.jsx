import { Link } from "react-router";
import { useState } from "react";
import { saveUser, getUsers } from "../services/local_storage.js";
import InputField from "../components/inputfield.jsx";

function Register() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [nameError, setNameError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [confirmPasswordError, setConfirmPasswordError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!fullName.trim()) {
            setNameError("Please enter your full name.");
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            setEmailError("Please enter a valid email");
            return;
        }
        if (password.length < 8) {
            setPasswordError("Password must be at least 8 characters long.");
            return;
        }

        if (password !== confirmPassword) {
            setConfirmPasswordError("Passwords do not match.");
            return;
        }
        const users = getUsers();

        const emailAlreadyExists = users.some(
            (user) => user.email.toLowerCase() === email.trim().toLowerCase()
        );

        if (emailAlreadyExists) {
            setEmailError("This email is already registered.");
            return;
        }

        saveUser({ fullName, email, password });
        alert("Account created successfully!");
        setFullName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
    };

    return (
        <div className="min-h-screen w-screen bg-background flex items-center justify-center">
            <form onSubmit={handleSubmit}>
                <div className="bg-surface p-10 rounded-xl shadow-lg">
                    <header className="mb-6">
                        <h1 className="text-2xl font-bold text-[#1E293B] text-center">Create Account</h1>
                        <p className="text-center text-sm text-[#627188] mt-2">
                            Start sharing expenses with your friends and family!
                        </p>
                    </header>
                    <div>
                        <InputField label="Full Name" placeholder="Enter your full name" value={fullName} onChange={(e) => { setFullName(e.target.value); setNameError(""); }} error={nameError} />

                        <InputField label="Email" type="email" placeholder="Enter your email" value={email} onChange={(e) => { setEmail(e.target.value); setEmailError(""); }} error={emailError} />

                        <InputField label="Password" type="password" placeholder="Enter your password" value={password} onChange={(e) => { setPassword(e.target.value); setPasswordError(""); }} error={passwordError}/>

                        <InputField label="Confirm Password" type="password" placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => {
                                setConfirmPassword(e.target.value);
                                setConfirmPasswordError("");
                            }}
                            error={confirmPasswordError}
                        />


                        <button type="submit" className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors mt-2">
                            Create Account
                        </button>
                        <p className="text-center text-sm text-slate-600 mt-6">
                            Already have an account?{" "}
                            <Link to="/login" className="text-primary font-semibold hover:underline">
                                Login
                            </Link>
                        </p>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default Register;