import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { MailCheck } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import authApi from "../api/authApi";

function VerifyEmail() {
    const [params] = useSearchParams();
    const location = useLocation();
    const navigate = useNavigate();

    const email = params.get("email") || "";
    const [otp, setOtp] = useState("");
    const [message, setMessage] = useState(location.state?.message || "");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);

    const handleVerify = async e => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await authApi.verifyEmail({ email, otp });
            navigate("/login", {
                state: { message: response.data }
            });
        } catch (err) {
            setError(err.response?.data?.message || "Invalid or expired OTP.");
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        setError("");
        setMessage("");
        setResending(true);

        try {
            const response = await authApi.resendOtp({ email });
            setMessage(response.data.message);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to resend OTP.");
        } finally {
            setResending(false);
        }
    };

    return (
        <AuthLayout
            title="Verify your email"
            subtitle="Enter the six-digit verification code sent to your email."
        >
            <div className="email-icon"><MailCheck size={32} /></div>

            <p className="email-display">{email}</p>

            <form onSubmit={handleVerify} className="auth-form">
                {message && <div className="alert success-alert">{message}</div>}
                {error && <div className="alert error-alert">{error}</div>}

                <div className="form-group">
                    <label>Verification code</label>
                    <input
                        className="otp-input"
                        value={otp}
                        onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                        placeholder="000000"
                        inputMode="numeric"
                        maxLength="6"
                        pattern="[0-9]{6}"
                        required
                    />
                </div>

                <button className="primary-btn" type="submit" disabled={loading}>
                    {loading ? "Verifying..." : "Verify email"}
                </button>

                <button className="text-btn" type="button" onClick={handleResend} disabled={resending}>
                    {resending ? "Sending..." : "Resend verification code"}
                </button>

                <p className="auth-switch">
                    Wrong email? <Link to="/register">Register again</Link>
                </p>
            </form>
        </AuthLayout>
    );
}

export default VerifyEmail;