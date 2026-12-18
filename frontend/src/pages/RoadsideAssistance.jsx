import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
    CarFront,
    MapPin,
    Wrench,
    ArrowLeft,
    ArrowRight,
    AlertCircle,
    Fuel,
    LoaderCircle,
    Navigation,
    CheckCircle2
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import vehicleApi from "../api/vehicleApi";
import serviceRequestApi from "../api/serviceRequestApi";
import "../styles/request.css";
import "../styles/management.css";

const serviceOptions = [
    ["ROADSIDE_ASSISTANCE", "Roadside Assistance"],
    ["FUEL_DELIVERY", "Fuel Delivery"],
    ["MECHANIC_ASSISTANCE", "Mechanic Assistance"],
    ["EMERGENCY_ASSISTANCE", "Emergency Assistance"],
    ["OTHER", "Other"]
];

const issues = [
    ["ENGINE_PROBLEM", "Engine problem"],
    ["BATTERY_PROBLEM", "Battery problem"],
    ["FLAT_TYRE", "Flat tyre"],
    ["BRAKE_PROBLEM", "Brake problem"],
    ["ENGINE_OVERHEATING", "Engine overheating"],
    ["ACCIDENT", "Accident"],
    ["FUEL_EMPTY", "Ran out of fuel"],
    ["OTHER", "Other"]
];

const fuels = ["PETROL", "DIESEL", "CNG"];

function RoadsideAssistance() {
    const [params] = useSearchParams();
    const initial = params.get("type");

    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [locating, setLocating] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [submittedId, setSubmittedId] = useState("");

    const [form, setForm] = useState({
        serviceType: serviceOptions.some(option => option[0] === initial)
            ? initial
            : "ROADSIDE_ASSISTANCE",
        vehicleId: "",
        issueType: "",
        issueDescription: "",
        otherServiceDescription: "",
        fuelType: "PETROL",
        fuelQuantity: "",
        locationAddress: "",
        latitude: "",
        longitude: "",
        additionalNotes: ""
    });

    useEffect(() => {
        vehicleApi.getAll()
            .then(response => {
                setVehicles(response.data || []);

                if (response.data?.length) {
                    setForm(current => ({
                        ...current,
                        vehicleId: response.data[0].id
                    }));
                }
            })
            .catch(error => {
                setError(
                    error.response?.data?.message ||
                    "Could not load vehicles."
                );
            })
            .finally(() => setLoading(false));
    }, []);

    const change = event => {
        const { name, value } = event.target;

        setForm(current => ({
            ...current,
            [name]: value
        }));
    };

    const getMyLocation = () => {
        setError("");
        setSuccess("");

        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser.");
            return;
        }

        setLocating(true);

        navigator.geolocation.getCurrentPosition(
            position => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                setForm(current => ({
                    ...current,
                    latitude: latitude.toFixed(6),
                    longitude: longitude.toFixed(6),
                    locationAddress: current.locationAddress.trim()
                        ? current.locationAddress
                        : `Current location (${latitude.toFixed(6)}, ${longitude.toFixed(6)})`
                }));

                setSuccess("Your GPS location was detected successfully.");
                setLocating(false);
            },
            locationError => {
                let message = "Unable to detect your location.";

                if (locationError.code === 1) {
                    message = "Location permission denied. Please allow location access in your browser settings.";
                } else if (locationError.code === 2) {
                    message = "Your location is currently unavailable. Please check your device's location settings.";
                } else if (locationError.code === 3) {
                    message = "Location request timed out. Please try again.";
                }

                setError(message);
                setLocating(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        );
    };

    const submit = async event => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (Boolean(form.latitude.trim()) !== Boolean(form.longitude.trim())) {
            setError("Please enter both latitude and longitude.");
            return;
        }

        setSaving(true);

        const data = {
            serviceType: form.serviceType,
            vehicleId: form.vehicleId,
            locationAddress: form.locationAddress.trim(),
            notes: form.additionalNotes.trim() || null
        };

        if (form.latitude.trim() && form.longitude.trim()) {
            data.latitude = Number(form.latitude);
            data.longitude = Number(form.longitude);
        }

        if (form.serviceType === "ROADSIDE_ASSISTANCE") {
            data.issueType = form.issueType;
            data.issueDescription =
                form.issueDescription.trim() || null;
        }

        if (
            ["MECHANIC_ASSISTANCE", "EMERGENCY_ASSISTANCE"]
                .includes(form.serviceType)
        ) {
            data.issueDescription = form.issueDescription.trim();
        }

        if (form.serviceType === "FUEL_DELIVERY") {
            data.fuelType = form.fuelType;
            data.fuelQuantity = Number(form.fuelQuantity);
        }

        if (form.serviceType === "OTHER") {
            data.otherServiceDescription =
                form.otherServiceDescription.trim();
        }

        try {
            const response = await serviceRequestApi.create(data);
            const requestId = response.data?.id;

            setSubmittedId(requestId || "");
            setSuccess("Your service request has been submitted successfully.");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to submit your request. Please check the details."
            );
        } finally {
            setSaving(false);
        }
    };

    const fuel = form.serviceType === "FUEL_DELIVERY";
    const roadside = form.serviceType === "ROADSIDE_ASSISTANCE";

    const needsDescription = [
        "MECHANIC_ASSISTANCE",
        "EMERGENCY_ASSISTANCE"
    ].includes(form.serviceType);

    return (
        <>
            <Navbar />

            <main className="request-page">
                <div className="request-container">

                    <Link to="/dashboard" className="back-link">
                        <ArrowLeft size={17} />
                        Back to Dashboard
                    </Link>

                    <div className="request-heading">
                        <div className="request-heading-icon">
                            {fuel ? <Fuel size={30} /> : <Wrench size={30} />}
                        </div>

                        <span className="request-label">
                            SERVICE BOOKING
                        </span>

                        <h1>Request assistance</h1>

                        <p>
                            Share a few details and we'll register your service request.
                        </p>
                    </div>

                    {loading ? (
                        <div className="manage-empty">
                            Loading your vehicles...
                        </div>
                    ) : vehicles.length === 0 ? (
                        <div className="manage-empty">
                            <CarFront size={40} />
                            <h3>Add a vehicle first</h3>
                            <p>
                                You need at least one saved vehicle to request assistance.
                            </p>
                            <Link className="manage-primary" to="/vehicles">
                                Manage vehicles
                            </Link>
                        </div>
                    ) : success && submittedId ? (
                        <div className="request-success-card">
                            <div className="request-success-icon">
                                <CheckCircle2 size={42} />
                            </div>

                            <h2>Request submitted successfully!</h2>

                            <p>
                                Your service request has been registered.
                                Keep your reference ID for future tracking.
                            </p>

                            <div className="request-reference">
                                <span>Request Reference</span>
                                <strong>{submittedId}</strong>
                            </div>

                            <Link
                                to="/service-history"
                                className="request-submit request-success-button"
                            >
                                View Service History
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/dashboard"
                                className="request-success-back"
                            >
                                Back to Dashboard
                            </Link>
                        </div>
                    ) : (
                        <form className="request-form" onSubmit={submit}>
                            {error && (
                                <div className="request-error">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="manage-alert success">
                                    {success}
                                </div>
                            )}

                            <div className="form-section">
                                <h2>
                                    <Wrench size={21} />
                                    Service details
                                </h2>

                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Service type *</label>
                                        <select
                                            name="serviceType"
                                            value={form.serviceType}
                                            onChange={change}
                                        >
                                            {serviceOptions.map(option => (
                                                <option value={option[0]} key={option[0]}>
                                                    {option[1]}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Select vehicle *</label>
                                        <select
                                            name="vehicleId"
                                            value={form.vehicleId}
                                            onChange={change}
                                            required
                                        >
                                            {vehicles.map(vehicle => (
                                                <option value={vehicle.id} key={vehicle.id}>
                                                    {vehicle.brand} {vehicle.model}
                                                    {" — "}
                                                    {vehicle.registrationNumber}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {roadside && (
                                <div className="form-section">
                                    <h2>
                                        <AlertCircle size={21} />
                                        Problem details
                                    </h2>

                                    <div className="form-group">
                                        <label>Issue type *</label>
                                        <select
                                            name="issueType"
                                            value={form.issueType}
                                            onChange={change}
                                            required
                                        >
                                            <option value="">Select the issue</option>
                                            {issues.map(issue => (
                                                <option value={issue[0]} key={issue[0]}>
                                                    {issue[1]}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>
                                            {form.issueType === "OTHER"
                                                ? "Describe the issue *"
                                                : "Additional description"}
                                        </label>

                                        <textarea
                                            name="issueDescription"
                                            value={form.issueDescription}
                                            onChange={change}
                                            maxLength="500"
                                            required={form.issueType === "OTHER"}
                                            placeholder="Describe what happened..."
                                        />
                                    </div>
                                </div>
                            )}

                            {needsDescription && (
                                <div className="form-section">
                                    <h2>
                                        <AlertCircle size={21} />
                                        Problem details
                                    </h2>

                                    <div className="form-group">
                                        <label>Describe the problem *</label>
                                        <textarea
                                            name="issueDescription"
                                            value={form.issueDescription}
                                            onChange={change}
                                            maxLength="500"
                                            required
                                            placeholder="Explain what assistance you need..."
                                        />
                                    </div>
                                </div>
                            )}

                            {fuel && (
                                <div className="form-section">
                                    <h2>
                                        <Fuel size={21} />
                                        Fuel details
                                    </h2>

                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Fuel type *</label>
                                            <select
                                                name="fuelType"
                                                value={form.fuelType}
                                                onChange={change}
                                            >
                                                {fuels.map(item => (
                                                    <option key={item} value={item}>
                                                        {item}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label>Quantity in litres *</label>
                                            <input
                                                type="number"
                                                name="fuelQuantity"
                                                min="0.01"
                                                max="999999"
                                                step="0.01"
                                                value={form.fuelQuantity}
                                                onChange={change}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {form.serviceType === "OTHER" && (
                                <div className="form-section">
                                    <div className="form-group">
                                        <label>Describe the service you need *</label>
                                        <textarea
                                            name="otherServiceDescription"
                                            value={form.otherServiceDescription}
                                            onChange={change}
                                            maxLength="500"
                                            required
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="form-section">
                                <h2>
                                    <MapPin size={21} />
                                    Location
                                </h2>

                                <div className="form-group">
                                    <label>Current location / address *</label>

                                    <div className="location-input-row">
                                        <input
                                            name="locationAddress"
                                            value={form.locationAddress}
                                            onChange={change}
                                            maxLength="500"
                                            required
                                            placeholder="Street, area, city, nearby landmark"
                                        />

                                        <button
                                            type="button"
                                            className="location-button"
                                            onClick={getMyLocation}
                                            disabled={locating}
                                        >
                                            {locating
                                                ? <LoaderCircle size={17} className="spin" />
                                                : <Navigation size={17} />}

                                            {locating ? "Locating..." : "Get My Location"}
                                        </button>
                                    </div>
                                </div>

                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Latitude (optional)</label>
                                        <input
                                            type="number"
                                            name="latitude"
                                            min="-90"
                                            max="90"
                                            step="any"
                                            value={form.latitude}
                                            onChange={change}
                                            placeholder="e.g. 16.5062"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Longitude (optional)</label>
                                        <input
                                            type="number"
                                            name="longitude"
                                            min="-180"
                                            max="180"
                                            step="any"
                                            value={form.longitude}
                                            onChange={change}
                                            placeholder="e.g. 80.6480"
                                        />
                                    </div>
                                </div>

                                <small className="location-help">
                                    Click Get My Location to automatically detect your GPS coordinates.
                                    You can edit the address to include a nearby landmark.
                                </small>
                            </div>

                            <div className="form-section">
                                <div className="form-group">
                                    <label>Additional notes (optional)</label>
                                    <textarea
                                        name="additionalNotes"
                                        value={form.additionalNotes}
                                        onChange={change}
                                        maxLength="500"
                                        placeholder="Any extra information for the service team..."
                                    />
                                </div>
                            </div>

                            <button
                                className="request-submit"
                                disabled={saving}
                            >
                                {saving ? (
                                    <LoaderCircle size={18} className="spin" />
                                ) : (
                                    "Submit service request"
                                )}

                                {!saving && <ArrowRight size={18} />}
                            </button>
                        </form>
                    )}
                </div>
            </main>

            <Footer />
        </>
    );
}

export default RoadsideAssistance;