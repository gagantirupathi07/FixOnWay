import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import authApi from "../api/authApi";

function Register() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        state: "",
        country: "India",
        postalCode: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        role: "USER"
    });

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setError("");

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        const { confirmPassword, ...data } = form;

        setLoading(true);

        try {
            const response = await authApi.register(data);

            navigate(`/verify-email?email=${encodeURIComponent(response.data.email)}`, {
                state: { message: response.data.message }
            });
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Join FixOnWay and get reliable roadside assistance."
        >
            <form onSubmit={handleSubmit} className="auth-form">
                {error && <div className="alert error-alert">{error}</div>}

                <div className="form-grid">
                    <div className="form-group">
                        <label>First name</label>
                        <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First name" minLength="2" maxLength="50" required />
                    </div>

                    <div className="form-group">
                        <label>Last name</label>
                        <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last name" maxLength="50" required />
                    </div>
                </div>

                <div className="form-group">
                    <label>Email address</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" maxLength="150" required />
                </div>

                <div className="form-group">
                    <label>Phone number</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="10-15 digit phone number" pattern="[0-9]{10,15}" required />
                </div>

                <div className="form-group">
                    <label>Address</label>
                    <input name="address" value={form.address} onChange={handleChange} placeholder="House number, street, area" maxLength="255" required />
                </div>

                <div className="form-grid">
                    <div className="form-group">
                        <label>City</label>
                        <input name="city" value={form.city} onChange={handleChange} placeholder="City" maxLength="50" required />
                    </div>

                    <div className="form-group">
                        <label>State</label>
                        <input name="state" value={form.state} onChange={handleChange} placeholder="State" maxLength="50" required />
                    </div>
                </div>

                <div className="form-grid">
                    <div className="form-group">
                        <label>Country</label>
                        <input name="country" value={form.country} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Postal code</label>
                        <input name="postalCode" value={form.postalCode} onChange={handleChange} placeholder="Postal code" maxLength="15" required />
                    </div>
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <div className="password-input">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Create a strong password"
                            minLength="8"
                            maxLength="12"
                            pattern="(?=\S+$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,12}"
                            title="Use 8-12 characters with uppercase, lowercase, number and special character."
                            required
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    <small>8-12 characters, including uppercase, lowercase, number and special symbol.</small>
                </div>

                <div className="form-group">
                    <label>Confirm password</label>
                    <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm your password" required />
                </div>

                <button className="primary-btn" type="submit" disabled={loading}>
                    {loading ? "Creating account..." : <><UserPlus size={18} /> Create account</>}
                </button>

                <p className="auth-switch">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </form>
        </AuthLayout>
    );
}

export default Register;