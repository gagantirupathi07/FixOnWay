import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut, UserRound, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/authContext";
import profileApi from "../api/profileApi";
import logo from "../assets/hero.jpg";
import "../styles/navbar.css";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [imageUrl, setImageUrl] = useState("");

    const loadProfileImage = async () => {
        if (!user) {
            setImageUrl(prev => {
                if (prev) URL.revokeObjectURL(prev);
                return "";
            });
            return;
        }

        try {
            const res = await profileApi.getProfileImage();

            if (!res.data.type?.startsWith("image/")) return;

            const url = URL.createObjectURL(res.data);

            setImageUrl(prev => {
                if (prev) URL.revokeObjectURL(prev);
                return url;
            });
        } catch {
            setImageUrl(prev => {
                if (prev) URL.revokeObjectURL(prev);
                return "";
            });
        }
    };

    useEffect(() => {
        loadProfileImage();

        const handleImageUpdate = () => loadProfileImage();

        window.addEventListener("profile:image-updated", handleImageUpdate);

        return () => {
            window.removeEventListener("profile:image-updated", handleImageUpdate);
        };
    }, [user?.id]);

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
                    <img src={logo} alt="FixOnWay Logo" className="navbar-logo" />
                    <span className="brand-name">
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

                            <Link to="/vehicles" className="nav-profile">
                                Vehicles
                            </Link>

                            <Link to="/service-history" className="nav-profile">
                                Requests
                            </Link>

                            <Link to="/profile" className="nav-profile">
                                <span className="navbar-avatar">
                                    {imageUrl ? (
                                        <img src={imageUrl} alt="Profile" />
                                    ) : (
                                        <UserRound size={19} />
                                    )}
                                </span>
                                My Profile
                            </Link>

                            <button className="nav-logout" onClick={handleLogout}>
                                <LogOut size={17} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-login">Login</Link>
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