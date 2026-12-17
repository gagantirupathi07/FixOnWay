import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    Truck,
    LogOut,
    UserRound,
    LayoutDashboard
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
        } finally {
            navigate("/login", { replace: true });
        }
    };

    return (
        <header className="main-navbar">
            <div className="navbar-container">

                <Link to="/" className="brand">
                    <span className="brand-icon">
                        <Truck size={23} />
                    </span>
                    <span>
                        Fix<span>OnWay</span>
                    </span>
                </Link>

                <nav className="nav-links">
                    <NavLink to="/">Home</NavLink>
                    <a href="/#about">About</a>
                    <a href="/#services">Services</a>
                </nav>

                <div className="nav-actions">
                    {user ? (
                        <>
                            <Link to="/dashboard" className="nav-dashboard">
                                <LayoutDashboard size={17} />
                                Dashboard
                            </Link>

                            <Link to="/profile" className="nav-profile">
                                <UserRound size={17} />
                                My Profile
                            </Link>

                            <button
                                className="nav-logout"
                                onClick={handleLogout}
                            >
                                <LogOut size={17} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-login">
                                Login
                            </Link>

                            <Link to="/register" className="nav-register">
                                Get Started
                            </Link>
                        </>
                    )}
                </div>

            </div>
        </header>
    );
}

export default Navbar;