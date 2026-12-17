import { Link } from "react-router-dom";
import {
    CarFront,
    Fuel,
    MapPin,
    Wrench,
    Clock,
    ShieldCheck,
    ArrowRight
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import heroImage from "../assets/hero.jpg";

function Home() {
    const { user } = useAuth();

    return (
        <>
            <Navbar />
            <main>
                <section className="home-hero">
                    <div className="home-hero-content">
                        <span className="home-tag">
                            YOUR ROADSIDE ASSISTANCE PARTNER
                        </span>
                        <h1>
                            Stranded on the road?
                            <span> We're on our way.</span>
                        </h1>
                        <p>
                            Unexpected vehicle breakdowns and fuel shortages
                            shouldn't stop your journey. FixOnWay connects you
                            with roadside assistance and fuel delivery when
                            you need help the most.
                        </p>
                        <div className="hero-buttons">
                            <Link to={user ? "/dashboard" : "/register"} className="hero-primary-btn">
                                {user ? "Go to Dashboard" : "Get Started"}
                                <ArrowRight size={18} />
                            </Link>
                            <a href="#about" className="hero-secondary-btn">
                                Explore FixOnWay
                            </a>
                        </div>
                        <div className="hero-trust">
                            <span><ShieldCheck size={17} /> Reliable Support</span>
                            <span><Clock size={17} /> Quick Assistance</span>
                        </div>
                    </div>
                    <div className="home-hero-image">
                        <img
                            src={heroImage}
                            alt="FixOnWay roadside assistance"
                        />
                    </div>
                </section>

                <section className="about-section" id="about">
                    <div className="section-heading">
                        <span className="home-tag">ABOUT FIXONWAY</span>
                        <h2>Making roadside assistance easier and faster.</h2>
                    </div>
                    <div className="about-content">
                        <p>
                            FixOnWay is a roadside assistance platform designed
                            to help vehicle owners overcome unexpected problems
                            during their journeys. Whether your vehicle breaks
                            down or you run out of fuel, our platform aims to
                            connect you with suitable nearby assistance.
                        </p>
                        <p>
                            By bringing customers and service providers together
                            through a single platform, FixOnWay aims to simplify
                            service requests, improve accessibility, and provide
                            a convenient roadside support experience.
                        </p>
                    </div>
                </section>

                <section className="services-section" id="services">
                    <div className="section-heading">
                        <span className="home-tag">WHAT WE OFFER</span>
                        <h2>Assistance when you need it.</h2>
                        <p>
                            Explore the services planned for the FixOnWay platform.
                        </p>
                    </div>
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon"><CarFront /></div>
                            <h3>Roadside Assistance</h3>
                            <p>
                                Request help when your vehicle experiences
                                unexpected breakdowns or roadside problems.
                            </p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon"><Fuel /></div>
                            <h3>Fuel Delivery</h3>
                            <p>
                                Request fuel delivery when your vehicle runs
                                out of fuel during your journey.
                            </p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon"><Wrench /></div>
                            <h3>Mechanic Assistance</h3>
                            <p>
                                Connect with available mechanics for vehicle
                                repair and emergency assistance.
                            </p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon"><MapPin /></div>
                            <h3>Live Tracking</h3>
                            <p>
                                Track assigned service providers and monitor
                                assistance progress.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="home-cta">
                    <h2>Don't let unexpected problems stop your journey.</h2>
                    <p>Join FixOnWay and get ready for a better roadside assistance experience.</p>
                    <Link to={user ? "/dashboard" : "/register"}>
                        {user ? "Visit Dashboard" : "Create Your Account"}
                        <ArrowRight size={18} />
                    </Link>
                </section>
            </main>
            <Footer />
        </>
    );
}

export default Home;