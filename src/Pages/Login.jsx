import { useState } from "react";
import { login } from "../auth/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = () => {
        if (!login(email, password)) return alert("Invalid credentials");
        navigate("/");
    };

    return (
        <div className="auth-box">
            <h2>Login</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
            <p>New user? <Link to="/signup">Sign up</Link></p>
        </div>
    );
}