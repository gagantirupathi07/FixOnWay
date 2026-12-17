import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LogIn } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async e => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login({ email, password });
            navigate("/dashboard", { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to access your FixOnWay account."
        >
            {location.state?.message && (
                <div className="alert success-alert">{location.state.message}</div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
                {error && <div className="alert error-alert">{error}</div>}

                <div className="form-group">
                    <label>Email address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                    />
                </div>

                <div className="form-group">
                    <div className="label-row">
                        <label>Password</label>
                        <Link to="/forgot-password">Forgot password?</Link>
                    </div>

                    <div className="password-input">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <button className="primary-btn" type="submit" disabled={loading}>
                    {loading ? "Signing in..." : <><LogIn size={18} /> Sign in</>}
                </button>

                <p className="auth-switch">
                    Don't have an account? <Link to="/register">Create account</Link>
                </p>
            </form>
        </AuthLayout>
    );
}

export default Login;