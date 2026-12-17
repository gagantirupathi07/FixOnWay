import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import authApi from "../api/authApi";

function ForgotPassword() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async e => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await authApi.forgotPassword({ email });
            setMessage(response.data);
            navigate(`/reset-password?email=${encodeURIComponent(email)}`, {
                state: { message: response.data }
            });
        } catch (err) {
            setError(err.response?.data?.message || "Unable to process your request.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Forgot password?"
            subtitle="Enter your registered email to receive a password reset code."
        >
            <div className="email-icon"><Mail size={30} /></div>

            <form onSubmit={handleSubmit} className="auth-form">
                {message && <div className="alert success-alert">{message}</div>}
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

                <button className="primary-btn" type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Send reset code"}
                </button>

                <p className="auth-switch">
                    Remember your password? <Link to="/login">Sign in</Link>
                </p>
            </form>
        </AuthLayout>
    );
}

export default ForgotPassword;