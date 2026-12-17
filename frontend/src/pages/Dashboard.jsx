import { Link } from "react-router-dom";
import {
    CarFront,
    Fuel,
    Wrench,
    MapPin,
    Clock,
    ClipboardList,
    ShieldCheck,
    ArrowRight
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

function Dashboard() {
    const { user } = useAuth();

    const services = [
        {
            title: "Roadside Assistance",
            description: "Get help with unexpected vehicle breakdowns.",
            icon: CarFront,
            path: "/roadside-assistance",
            color: "green"
        },
        {
            title: "Fuel Delivery",
            description: "Get fuel delivered when you run out.",
            icon: Fuel,
            path: "/fuel-delivery",
            color: "blue"
        },
        {
            title: "Mechanic Assistance",
            description: "Find help for vehicle repair and maintenance.",
            icon: Wrench,
            path: "/roadside-assistance",
            color: "orange"
        }
    ];

    return (
        <>
            <Navbar />
            <main className="dashboard-page">
                <div className="dashboard-container">
                    <section className="dashboard-welcome">
                        <div>
                            <span className="dashboard-label">
                                CUSTOMER DASHBOARD
                            </span>
                            <h1>
                                Welcome back, {user?.fullName?.split(" ")[0] || "User"}!
                            </h1>
                            <p>
                                Need help on the road? We're here to keep
                                your journey moving.
                            </p>
                        </div>
                        <div className="welcome-icon">
                            <CarFront size={55} />
                        </div>
                    </section>

                    <section className="dashboard-stats">
                        <div className="stat-card">
                            <div className="stat-icon green">
                                <ClipboardList />
                            </div>
                            <div>
                                <h3>0</h3>
                                <p>Total Requests</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon blue">
                                <Clock />
                            </div>
                            <div>
                                <h3>0</h3>
                                <p>Active Requests</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon orange">
                                <ShieldCheck />
                            </div>
                            <div>
                                <h3>0</h3>
                                <p>Completed Services</p>
                            </div>
                        </div>
                    </section>

                    <section className="dashboard-services">
                        <div className="dashboard-section-heading">
                            <div>
                                <span className="dashboard-label">
                                    OUR SERVICES
                                </span>
                                <h2>How can we help you?</h2>
                                <p>Select a service to get started.</p>
                            </div>
                        </div>
                        <div className="dashboard-service-grid">
                            {services.map((service) => {
                                const Icon = service.icon;
                                return (
                                    <Link
                                        to={service.path}
                                        className="dashboard-service-card"
                                        key={service.title}
                                    >
                                        <div className={`dashboard-service-icon ${service.color}`}>
                                            <Icon size={27} />
                                        </div>
                                        <h3>{service.title}</h3>
                                        <p>{service.description}</p>
                                        <span className="service-coming-soon">
                                            Request Assistance
                                            <ArrowRight size={14} />
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    </section>

                    <section className="dashboard-activity">
                        <div className="activity-heading">
                            <div>
                                <span className="dashboard-label">
                                    YOUR ACTIVITY
                                </span>
                                <h2>Recent Requests</h2>
                            </div>
                        </div>
                        <div className="empty-activity">
                            <div className="empty-activity-icon">
                                <ClipboardList size={32} />
                            </div>
                            <h3>No service requests yet</h3>
                            <p>
                                Your service request history will appear here
                                once you start using FixOnWay.
                            </p>
                        </div>
                    </section>

                    <section className="dashboard-help">
                        <div>
                            <h2>We're always ready to help.</h2>
                            <p>
                                Stay prepared for unexpected situations
                                during your journey.
                            </p>
                        </div>
                        <div className="dashboard-help-icon">
                            <MapPin size={35} />
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}

export default Dashboard;