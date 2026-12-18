import { useEffect, useState } from "react";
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

import { useAuth } from "../context/authContext";
import serviceRequestApi from "../api/serviceRequestApi";

import "../styles/dashboard.css";
import "../styles/management.css";

const services = [
    {
        title: "Roadside Assistance",
        description: "Get help with unexpected vehicle breakdowns.",
        icon: CarFront,
        type: "ROADSIDE_ASSISTANCE",
        color: "green"
    },
    {
        title: "Fuel Delivery",
        description: "Get fuel delivered when you run out.",
        icon: Fuel,
        type: "FUEL_DELIVERY",
        color: "blue"
    },
    {
        title: "Mechanic Assistance",
        description: "Find help for vehicle repair and maintenance.",
        icon: Wrench,
        type: "MECHANIC_ASSISTANCE",
        color: "orange"
    }
];

function Dashboard() {
    const { user } = useAuth();

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        serviceRequestApi.getAll()
            .then(response => setRequests(response.data))
            .catch(() => setRequests([]))
            .finally(() => setLoading(false));
    }, []);

    const active = requests.filter(
        request =>
            !["COMPLETED", "CANCELLED"].includes(request.status)
    ).length;

    const completed = requests.filter(
        request => request.status === "COMPLETED"
    ).length;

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
                                Welcome back,{" "}
                                {user?.fullName?.split(" ")[0] || "User"}!
                            </h1>

                            <p>
                                Need help on the road?
                                We're here to keep your journey moving.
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
                                <h3>
                                    {loading ? "—" : requests.length}
                                </h3>
                                <p>Total Requests</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon blue">
                                <Clock />
                            </div>

                            <div>
                                <h3>
                                    {loading ? "—" : active}
                                </h3>
                                <p>Active Requests</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon orange">
                                <ShieldCheck />
                            </div>

                            <div>
                                <h3>
                                    {loading ? "—" : completed}
                                </h3>
                                <p>Completed Services</p>
                            </div>
                        </div>

                    </section>

                    <section className="dashboard-quick-links">
                        <Link to="/vehicles">
                            <CarFront size={19} />
                            Manage vehicles
                            <ArrowRight size={16} />
                        </Link>

                        <Link to="/service-history">
                            <ClipboardList size={19} />
                            Service history
                            <ArrowRight size={16} />
                        </Link>
                    </section>

                    <section className="dashboard-services">
                        <div className="dashboard-section-heading">
                            <span className="dashboard-label">
                                OUR SERVICES
                            </span>

                            <h2>How can we help you?</h2>

                            <p>Select a service to get started.</p>
                        </div>

                        <div className="dashboard-service-grid">
                            {services.map(service => {
                                const Icon = service.icon;

                                return (
                                    <Link
                                        to={`/roadside-assistance?type=${service.type}`}
                                        className="dashboard-service-card"
                                        key={service.type}
                                    >
                                        <div
                                            className={`dashboard-service-icon ${service.color}`}
                                        >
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
                            <span className="dashboard-label">
                                YOUR ACTIVITY
                            </span>

                            <h2>Recent Requests</h2>
                        </div>

                        {requests.length === 0 && !loading ? (
                            <div className="empty-activity">
                                <div className="empty-activity-icon">
                                    <ClipboardList size={32} />
                                </div>

                                <h3>No service requests yet</h3>

                                <p>
                                    Your service request history will appear
                                    here once you start using FixOnWay.
                                </p>
                            </div>
                        ) : (
                            <div className="recent-request-list">
                                {requests.slice(0, 3).map(request => (
                                    <Link
                                        to="/service-history"
                                        className="recent-request"
                                        key={request.id}
                                    >
                                        <div>
                                            <strong>
                                                {request.serviceType.replaceAll("_", " ")}
                                            </strong>

                                            <small>
                                                {request.vehicleName}
                                                {" · "}
                                                {new Date(
                                                    request.createdAt
                                                ).toLocaleDateString()}
                                            </small>
                                        </div>

                                        <span
                                            className={`status-pill ${request.status.toLowerCase().replaceAll("_", "-")}`}
                                        >
                                            {request.status.replaceAll("_", " ")}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        )}

                        <Link
                            className="history-link"
                            to="/service-history"
                        >
                            View all requests
                            <ArrowRight size={16} />
                        </Link>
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