import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    ArrowLeft,
    ClipboardList,
    Eye,
    Ban,
    LoaderCircle
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import serviceRequestApi from "../api/serviceRequestApi";

import "../styles/management.css";

const labels = {
    ROADSIDE_ASSISTANCE: "Roadside assistance",
    FUEL_DELIVERY: "Fuel delivery",
    MECHANIC_ASSISTANCE: "Mechanic assistance",
    EMERGENCY_ASSISTANCE: "Emergency assistance",
    OTHER: "Other service"
};

const statusClass = status =>
    (status || "").toLowerCase().replaceAll("_", "-");

function ServiceHistory() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selected, setSelected] = useState(null);
    const [busy, setBusy] = useState("");

    const load = async () => {
        try {
            const response = await serviceRequestApi.getAll();
            setItems(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to load service history."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const details = async id => {
        try {
            const response = await serviceRequestApi.getOne(id);
            setSelected(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to load request details."
            );
        }
    };

    const cancel = async id => {
        if (!window.confirm(
            "Are you sure you want to cancel this request?"
        )) {
            return;
        }

        setBusy(id);
        setError("");

        try {
            await serviceRequestApi.cancel(id);

            await load();

            if (selected?.id === id) {
                const response = await serviceRequestApi.getOne(id);
                setSelected(response.data);
            }
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "This request cannot be cancelled."
            );
        } finally {
            setBusy("");
        }
    };

    const canCancel = status =>
        !["COMPLETED", "CANCELLED", "IN_PROGRESS"].includes(status);

    return (
        <>
            <Navbar />

            <main className="manage-page">
                <div className="manage-container">

                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={17} />
                        Dashboard
                    </Link>

                    <div className="manage-heading">
                        <div>
                            <span className="manage-kicker">
                                YOUR ACTIVITY
                            </span>

                            <h1>Service History</h1>

                            <p>
                                Track the status of your assistance requests.
                            </p>
                        </div>

                        <Link
                            to="/roadside-assistance"
                            className="manage-primary"
                        >
                            New request
                        </Link>
                    </div>

                    {error && (
                        <div className="manage-alert error">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className="manage-empty">
                            Loading service history...
                        </div>
                    ) : items.length === 0 ? (
                        <div className="manage-empty">
                            <ClipboardList size={42} />

                            <h3>No service requests yet</h3>

                            <p>
                                Your requests will appear here after
                                you book a service.
                            </p>

                            <Link
                                className="manage-primary"
                                to="/roadside-assistance"
                            >
                                Request assistance
                            </Link>
                        </div>
                    ) : (
                        <div className="history-list">
                            {items.map(item => (
                                <article
                                    className="history-card"
                                    key={item.id}
                                >
                                    <div className="history-card-main">

                                        <div className="history-icon">
                                            <ClipboardList />
                                        </div>

                                        <div className="history-info">
                                            <h3>
                                                {labels[item.serviceType] ||
                                                    item.serviceType}
                                            </h3>

                                            <p>
                                                {item.vehicleName}
                                                {" · "}
                                                {item.registrationNumber}
                                            </p>

                                            <small>
                                                {new Date(
                                                    item.createdAt
                                                ).toLocaleString()}
                                            </small>
                                        </div>

                                        <span
                                            className={`status-pill ${statusClass(item.status)}`}
                                        >
                                            {item.status.replaceAll("_", " ")}
                                        </span>
                                    </div>

                                    <div className="history-card-actions">
                                        <button
                                            onClick={() => details(item.id)}
                                        >
                                            <Eye size={16} />
                                            Details
                                        </button>

                                        {canCancel(item.status) && (
                                            <button
                                                className="delete-action"
                                                disabled={busy === item.id}
                                                onClick={() => cancel(item.id)}
                                            >
                                                {busy === item.id
                                                    ? <LoaderCircle className="spin" />
                                                    : <Ban size={16} />}

                                                Cancel request
                                            </button>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                    {selected && (
                        <div
                            className="detail-backdrop"
                            onClick={() => setSelected(null)}
                        >
                            <section
                                className="detail-panel"
                                onClick={event => event.stopPropagation()}
                            >
                                <div className="detail-head">
                                    <div>
                                        <span className="manage-kicker">
                                            REQUEST DETAILS
                                        </span>

                                        <h2>
                                            {labels[selected.serviceType] ||
                                                selected.serviceType}
                                        </h2>
                                    </div>

                                    <button
                                        className="icon-btn"
                                        onClick={() => setSelected(null)}
                                    >
                                        ×
                                    </button>
                                </div>

                                <span
                                    className={`status-pill ${statusClass(selected.status)}`}
                                >
                                    {selected.status.replaceAll("_", " ")}
                                </span>

                                <dl className="detail-grid">
                                    <dt>Vehicle</dt>
                                    <dd>{selected.vehicleName}</dd>

                                    <dt>Registration</dt>
                                    <dd>{selected.registrationNumber}</dd>

                                    {selected.issueType && (
                                        <>
                                            <dt>Issue</dt>
                                            <dd>
                                                {selected.issueType.replaceAll("_", " ")}
                                            </dd>
                                        </>
                                    )}

                                    {selected.issueDescription && (
                                        <>
                                            <dt>Description</dt>
                                            <dd>{selected.issueDescription}</dd>
                                        </>
                                    )}

                                    {selected.otherServiceDescription && (
                                        <>
                                            <dt>Service details</dt>
                                            <dd>
                                                {selected.otherServiceDescription}
                                            </dd>
                                        </>
                                    )}

                                    {selected.fuelType && (
                                        <>
                                            <dt>Fuel</dt>
                                            <dd>
                                                {selected.fuelType}
                                                {" · "}
                                                {selected.fuelQuantity} L
                                            </dd>
                                        </>
                                    )}

                                    <dt>Location</dt>
                                    <dd>{selected.locationAddress}</dd>

                                    {selected.latitude != null && (
                                        <>
                                            <dt>Coordinates</dt>
                                            <dd>
                                                {selected.latitude},{" "}
                                                {selected.longitude}
                                            </dd>
                                        </>
                                    )}

                                    {selected.additionalNotes && (
                                        <>
                                            <dt>Notes</dt>
                                            <dd>{selected.additionalNotes}</dd>
                                        </>
                                    )}

                                    <dt>Created</dt>
                                    <dd>
                                        {new Date(
                                            selected.createdAt
                                        ).toLocaleString()}
                                    </dd>

                                    <dt>Last updated</dt>
                                    <dd>
                                        {new Date(
                                            selected.updatedAt
                                        ).toLocaleString()}
                                    </dd>
                                </dl>

                                {canCancel(selected.status) && (
                                    <button
                                        className="manage-danger"
                                        disabled={busy === selected.id}
                                        onClick={() => cancel(selected.id)}
                                    >
                                        Cancel request
                                    </button>
                                )}
                            </section>
                        </div>
                    )}

                </div>
            </main>

            <Footer />
        </>
    );
}

export default ServiceHistory;