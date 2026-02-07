import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../auth/auth";

export default function Navbar() {
    const user = getUser();
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <h2>🎫 Eventify</h2>
            <div>
                {user ? (
                    <>
                        <Link to="/">Events</Link>
                        <button onClick={() => { logout(); navigate("/login"); }}>
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </div>
        </nav>
    );
}