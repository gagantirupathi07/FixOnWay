import { useState } from "react";
import { Link, useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { LockKeyhole } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import authApi from "../api/authApi";

function ResetPassword() {
    const [params] = useSearchParams();
    const location = useLocation();
    const navigate = useNavigate();

    const email = params.get("email") || "";

    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async e => {
        e.preventDefault();
        setError("");

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await authApi.resetPassword({
                email,
                otp,
                newPassword
            });

            navigate("/login", {
                state: { message: response.data }
            });
        } catch (err) {
            setError(err.response?.data?.message || "Password reset failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Reset your password"
            subtitle="Enter your OTP and create a new password."
        >
            {location.state?.message && (
                <div className="alert success-alert">{location.state.message}</div>
            )}

            <div className="email-display">{email}</div>

            <form onSubmit={handleSubmit} className="auth-form">
                {error && <div className="alert error-alert">{error}</div>}

                <div className="form-group">
                    <label>Reset OTP</label>
                    <input
                        value={otp}
                        onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                        placeholder="Enter 6-digit OTP"
                        inputMode="numeric"
                        maxLength="6"
                        pattern="[0-9]{6}"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>New password</label>
                    <input
                        type="password"
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                        placeholder="Create new password"
                        minLength="8"
                        maxLength="12"
                        pattern="(?=\S+$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,12}"
                        required
                    />
                    <small>8-12 characters with uppercase, lowercase, number and special symbol.</small>
                </div>

                <div className="form-group">
                    <label>Confirm new password</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={e => setConfirmPassword(e.target.value)}
                        placeholder="Confirm new password"
                        required
                    />
                </div>

                <button className="primary-btn" type="submit" disabled={loading}>
                    {loading ? "Resetting..." : <><LockKeyhole size={18} /> Reset password</>}
                </button>

                <p className="auth-switch">
                    <Link to="/login">Back to login</Link>
                </p>
            </form>
        </AuthLayout>
    );
}

export default ResetPassword;