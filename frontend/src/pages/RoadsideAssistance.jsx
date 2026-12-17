import { useState } from "react";
import { Link } from "react-router-dom";
import {
    CarFront,
    MapPin,
    Wrench,
    ArrowLeft,
    ArrowRight,
    AlertCircle
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/request.css";

function RoadsideAssistance() {
    const [form, setForm] = useState({
        vehicleType: "CAR",
        vehicleName: "",
        registrationNumber: "",
        issueType: "",
        description: "",
        location: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.vehicleName || !form.registrationNumber ||
            !form.issueType || !form.location) {
            setError("Please complete all required fields.");
            return;
        }

        setError("The request API has not been connected yet.");
    };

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
                            <Wrench size={30} />
                        </div>
                        <span className="request-label">ROADSIDE ASSISTANCE</span>
                        <h1>What happened to your vehicle?</h1>
                        <p>
                            Tell us about your vehicle and the problem.
                            We'll help you get the assistance you need.
                        </p>
                    </div>

                    <form className="request-form" onSubmit={handleSubmit}>

                        <div className="form-section">
                            <h2>
                                <CarFront size={21} />
                                Vehicle Information
                            </h2>

                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Vehicle Type *</label>
                                    <select
                                        name="vehicleType"
                                        value={form.vehicleType}
                                        onChange={handleChange}
                                    >
                                        <option value="CAR">Car</option>
                                        <option value="BIKE">Bike</option>
                                        <option value="SCOOTER">Scooter</option>
                                        <option value="OTHER">Other</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Vehicle Name / Model *</label>
                                    <input
                                        type="text"
                                        name="vehicleName"
                                        placeholder="e.g. Hyundai i20"
                                        value={form.vehicleName}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label>Registration Number *</label>
                                    <input
                                        type="text"
                                        name="registrationNumber"
                                        placeholder="e.g. AP 16 AB 1234"
                                        value={form.registrationNumber}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-section">
                            <h2>
                                <AlertCircle size={21} />
                                Problem Details
                            </h2>

                            <div className="form-group">
                                <label>What is the problem? *</label>
                                <select
                                    name="issueType"
                                    value={form.issueType}
                                    onChange={handleChange}
                                >
                                    <option value="">Select a problem</option>
                                    <option value="ENGINE_FAILURE">Engine Problem</option>
                                    <option value="BATTERY_FAILURE">Battery Problem</option>
                                    <option value="PUNCTURE">Flat Tyre / Puncture</option>
                                    <option value="BRAKE_FAILURE">Brake Problem</option>
                                    <option value="OVERHEATING">Engine Overheating</option>
                                    <option value="ACCIDENT">Accident Assistance</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Describe the Problem</label>
                                <textarea
                                    name="description"
                                    rows="4"
                                    placeholder="Explain what happened to your vehicle..."
                                    value={form.description}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-section">
                            <h2>
                                <MapPin size={21} />
                                Breakdown Location
                            </h2>

                            <div className="form-group">
                                <label>Current Location *</label>
                                <input
                                    type="text"
                                    name="location"
                                    placeholder="Enter your current location"
                                    value={form.location}
                                    onChange={handleChange}
                                />
                                <small>
                                    Live GPS location will be integrated in a later phase.
                                </small>
                            </div>
                        </div>

                        {error && (
                            <div className="request-error">
                                {error}
                            </div>
                        )}

                        <button type="submit" className="request-submit">
                            Submit Assistance Request
                            <ArrowRight size={18} />
                        </button>

                    </form>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default RoadsideAssistance;