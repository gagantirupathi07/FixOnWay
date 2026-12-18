import { useEffect, useState } from "react";
import {
    CarFront,
    Plus,
    Pencil,
    Trash2,
    X,
    LoaderCircle,
    ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import vehicleApi from "../api/vehicleApi";

import "../styles/management.css";

const empty = {
    vehicleType: "CAR",
    brand: "",
    model: "",
    registrationNumber: "",
    fuelType: "PETROL",
    nickname: ""
};

const types = [
    "CAR",
    "BIKE",
    "SCOOTER",
    "SUV",
    "TRUCK",
    "OTHER"
];

const fuels = [
    "PETROL",
    "DIESEL",
    "ELECTRIC",
    "CNG",
    "HYBRID",
    "OTHER"
];

function Vehicles() {
    const [vehicles, setVehicles] = useState([]);
    const [form, setForm] = useState(empty);
    const [editing, setEditing] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const load = async () => {
        setLoading(true);

        try {
            const response = await vehicleApi.getAll();
            setVehicles(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to load vehicles."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const openAdd = () => {
        setEditing(null);
        setForm(empty);
        setError("");
        setShowForm(true);
    };

    const openEdit = vehicle => {
        setEditing(vehicle.id);

        setForm({
            vehicleType: vehicle.vehicleType,
            brand: vehicle.brand,
            model: vehicle.model,
            registrationNumber: vehicle.registrationNumber,
            fuelType: vehicle.fuelType,
            nickname: vehicle.nickname || ""
        });

        setError("");
        setShowForm(true);
    };

    const change = event => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const submit = async event => {
        event.preventDefault();

        setSaving(true);
        setError("");
        setMessage("");

        const data = {
            ...form,
            registrationNumber: form.registrationNumber
                .trim()
                .toUpperCase()
                .replace(/\s+/g, "")
        };

        try {
            if (editing) {
                await vehicleApi.update(editing, data);
            } else {
                await vehicleApi.create(data);
            }

            setShowForm(false);

            setMessage(
                editing
                    ? "Vehicle updated successfully."
                    : "Vehicle added successfully."
            );

            await load();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to save vehicle. Check the registration number."
            );
        } finally {
            setSaving(false);
        }
    };

    const remove = async vehicle => {
        if (!window.confirm(
            `Delete ${vehicle.brand} ${vehicle.model}?`
        )) {
            return;
        }

        setError("");
        setMessage("");

        try {
            await vehicleApi.remove(vehicle.id);

            setMessage("Vehicle deleted successfully.");

            await load();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete this vehicle. It may have an active request."
            );
        }
    };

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
                                YOUR GARAGE
                            </span>

                            <h1>My Vehicles</h1>

                            <p>
                                Add and manage the vehicles linked to your account.
                            </p>
                        </div>

                        <button
                            className="manage-primary"
                            onClick={openAdd}
                        >
                            <Plus size={18} />
                            Add Vehicle
                        </button>
                    </div>

                    {error && (
                        <div className="manage-alert error">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="manage-alert success">
                            {message}
                        </div>
                    )}

                    {showForm && (
                        <form
                            className="manage-form"
                            onSubmit={submit}
                        >
                            <div className="manage-form-title">
                                <h2>
                                    {editing
                                        ? "Edit vehicle"
                                        : "Add a vehicle"}
                                </h2>

                                <button
                                    type="button"
                                    className="icon-btn"
                                    onClick={() => setShowForm(false)}
                                >
                                    <X />
                                </button>
                            </div>

                            <div className="manage-grid">

                                <label>
                                    Vehicle type

                                    <select
                                        name="vehicleType"
                                        value={form.vehicleType}
                                        onChange={change}
                                    >
                                        {types.map(type => (
                                            <option key={type} value={type}>
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <label>
                                    Fuel type

                                    <select
                                        name="fuelType"
                                        value={form.fuelType}
                                        onChange={change}
                                    >
                                        {fuels.map(fuel => (
                                            <option key={fuel} value={fuel}>
                                                {fuel}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <label>
                                    Brand

                                    <input
                                        name="brand"
                                        value={form.brand}
                                        onChange={change}
                                        maxLength="50"
                                        placeholder="e.g. Hyundai"
                                        required
                                    />
                                </label>

                                <label>
                                    Model

                                    <input
                                        name="model"
                                        value={form.model}
                                        onChange={change}
                                        maxLength="50"
                                        placeholder="e.g. i20"
                                        required
                                    />
                                </label>

                                <label>
                                    Registration number

                                    <input
                                        name="registrationNumber"
                                        value={form.registrationNumber}
                                        onChange={change}
                                        maxLength="20"
                                        placeholder="e.g. AP 16 AB 1234"
                                        required
                                    />
                                </label>

                                <label>
                                    Nickname (optional)

                                    <input
                                        name="nickname"
                                        value={form.nickname}
                                        onChange={change}
                                        maxLength="50"
                                        placeholder="e.g. My daily ride"
                                    />
                                </label>

                            </div>

                            <div className="manage-form-actions">
                                <button
                                    type="button"
                                    className="manage-secondary"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="manage-primary"
                                    disabled={saving}
                                >
                                    {saving && (
                                        <LoaderCircle className="spin" />
                                    )}

                                    {saving
                                        ? "Saving..."
                                        : editing
                                            ? "Update vehicle"
                                            : "Save vehicle"}
                                </button>
                            </div>
                        </form>
                    )}

                    {loading ? (
                        <div className="manage-empty">
                            Loading your vehicles...
                        </div>
                    ) : vehicles.length === 0 ? (
                        <div className="manage-empty">
                            <CarFront size={42} />

                            <h3>No vehicles added</h3>

                            <p>
                                Add your car, bike or other vehicle
                                to book assistance faster.
                            </p>

                            <button
                                className="manage-primary"
                                onClick={openAdd}
                            >
                                <Plus size={17} />
                                Add your first vehicle
                            </button>
                        </div>
                    ) : (
                        <div className="vehicle-grid">
                            {vehicles.map(vehicle => (
                                <article
                                    className="vehicle-card"
                                    key={vehicle.id}
                                >
                                    <div className="vehicle-card-top">
                                        <div className="vehicle-icon">
                                            <CarFront size={25} />
                                        </div>

                                        <span>
                                            {vehicle.vehicleType}
                                        </span>
                                    </div>

                                    <h3>
                                        {vehicle.nickname ||
                                            `${vehicle.brand} ${vehicle.model}`}
                                    </h3>

                                    <p>
                                        {vehicle.brand} {vehicle.model}
                                    </p>

                                    <div className="vehicle-meta">
                                        <span>Registration</span>
                                        <strong>
                                            {vehicle.registrationNumber}
                                        </strong>
                                    </div>

                                    <div className="vehicle-meta">
                                        <span>Fuel</span>
                                        <strong>
                                            {vehicle.fuelType}
                                        </strong>
                                    </div>

                                    <div className="vehicle-actions">
                                        <button
                                            onClick={() => openEdit(vehicle)}
                                        >
                                            <Pencil size={15} />
                                            Edit
                                        </button>

                                        <button
                                            className="delete-action"
                                            onClick={() => remove(vehicle)}
                                        >
                                            <Trash2 size={15} />
                                            Delete
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                </div>
            </main>

            <Footer />
        </>
    );
}

export default Vehicles;