import { Link } from "react-router-dom";
import { ShieldCheck, MapPin, Clock } from "lucide-react";

function AuthLayout({ children, title, subtitle }) {
    return (
        <div className="auth-page">
            <div className="auth-visual">
                <Link to="/login" className="brand visual-brand">
                    <span className="brand-icon">F</span>
                    <span>Fix<span>OnWay</span></span>
                </Link>

                <div className="visual-content">
                    <span className="visual-tag">YOUR JOURNEY, OUR PRIORITY</span>
                    <h1>Help is always <span>on the way.</span></h1>
                    <p>
                        Reliable roadside assistance whenever and wherever
                        you need it. Get back on the road with FixOnWay.
                    </p>

                    <div className="visual-features">
                        <div><ShieldCheck /> Trusted assistance</div>
                        <div><MapPin /> Location-based support</div>
                        <div><Clock /> Quick response</div>
                    </div>
                </div>

                <p className="visual-footer">Drive confidently. We've got your back.</p>
            </div>

            <div className="auth-content">
                <div className="auth-card">
                    <div className="auth-heading">
                        <h2>{title}</h2>
                        <p>{subtitle}</p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}

export default AuthLayout;