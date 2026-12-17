import { Link } from "react-router-dom";
import { Truck, Mail, MapPin, Phone } from "lucide-react";

function Footer() {
    return (
        <footer className="main-footer">
            <div className="footer-container">
                <div className="footer-about">
                    <Link to="/" className="brand footer-brand">
                        <span className="brand-icon"><Truck size={23} /></span>
                        <span>Fix<span>OnWay</span></span>
                    </Link>

                    <p>
                        Your trusted roadside assistance companion.
                        We connect vehicle owners with reliable support
                        whenever they face unexpected problems on the road.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <a href="/#about">About Us</a>
                    <a href="/#services">Our Services</a>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </div>

                <div className="footer-services">
                    <h3>Our Services</h3>
                    <span>Roadside Assistance</span>
                    <span>Fuel Delivery</span>
                    <span>Mechanic Assistance</span>
                    <span>Live Service Tracking</span>
                </div>

                <div className="footer-contact">
                    <h3>Contact</h3>
                    <p><Mail size={16} /> support@fixonway.com</p>
                    <p><Phone size={16} /> Contact support</p>
                    <p><MapPin size={16} /> Assistance wherever you need us</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} FixOnWay. All rights reserved.</p>
                <p>Your journey, our responsibility.</p>
            </div>
        </footer>
    );
}

export default Footer;