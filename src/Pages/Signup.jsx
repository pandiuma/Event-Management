import { useState } from "react";
import { signup } from "../auth/auth";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignup = () => {
        if (!signup(email, password)) return alert("User exists");
        navigate("/");
    };

    return (
        <div className="auth-box">
            <h2>Sign Up</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
            <button onClick={handleSignup}>Create Account</button>
        </div>
    );
}