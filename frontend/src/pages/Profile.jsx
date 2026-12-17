import { useEffect, useRef, useState } from "react";
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    Edit3,
    Save,
    X,
    LoaderCircle,
    ShieldCheck,
    Camera,
    Trash2
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ImageCropper from "../components/ImageCropper";
import { useAuth } from "../context/AuthContext";
import profileApi from "../api/profileApi";
import "../styles/profile.css";

const emptyProfile = {
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    role: ""
};

function getProfileData(res) {
    const data = res?.data?.data ?? res?.data;
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("Invalid profile response.");
    }
    return { ...emptyProfile, ...data };
}

function getFormData(data) {
    return {
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        email: data.email || "",
        phoneNumber: data.phoneNumber || "",
        address: data.address || "",
        city: data.city || "",
        state: data.state || "",
        country: data.country || "",
        postalCode: data.postalCode || ""
    };
}

function Profile() {
    const { setUser } = useAuth();
    const fileInput = useRef(null);
    const cropUrlRef = useRef(null);

    const [profile, setProfile] = useState(emptyProfile);
    const [form, setForm] = useState(getFormData(emptyProfile));
    const [imageUrl, setImageUrl] = useState("");
    const [cropImage, setCropImage] = useState(null);
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        loadProfile();

        return () => {
            if (imageUrl) URL.revokeObjectURL(imageUrl);
            if (cropUrlRef.current) URL.revokeObjectURL(cropUrlRef.current);
        };
    }, []);

    const loadProfile = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await profileApi.getProfile();
            const data = getProfileData(res);

            setProfile(data);
            setForm(getFormData(data));

            await loadProfileImage();
        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load profile."
            );
        } finally {
            setLoading(false);
        }
    };

    const loadProfileImage = async () => {
        try {
            const res = await profileApi.getProfileImage();

            if (res.data.type && !res.data.type.startsWith("image/")) {
                throw new Error("Invalid image response.");
            }

            const url = URL.createObjectURL(res.data);

            setImageUrl(prev => {
                if (prev) URL.revokeObjectURL(prev);
                return url;
            });
        } catch (err) {
            if (err.response?.status !== 404) {
                console.error("Image loading error:", err);
            }
        }
    };

    const handleChange = e => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleEdit = () => {
        setForm(getFormData(profile));
        setEditing(true);
        setError("");
        setSuccess("");
    };

    const handleCancel = () => {
        setForm(getFormData(profile));
        setEditing(false);
        setError("");
    };

    // STEP 1: Select image and open crop editor. Do not upload here.
    const handleImageSelect = e => {
        const file = e.target.files?.[0];
        e.target.value = "";

        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            setError("Only JPG, PNG and WEBP images are allowed.");
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            setError("Image size must not exceed 10 MB.");
            return;
        }

        setError("");
        setSuccess("");

        if (cropUrlRef.current) {
            URL.revokeObjectURL(cropUrlRef.current);
        }

        const url = URL.createObjectURL(file);
        cropUrlRef.current = url;
        setCropImage(url);
    };

    // STEP 2: Upload only when Save Photo is clicked.
    const handleCropSave = async croppedFile => {
        try {
            setUploading(true);
            setError("");
            setSuccess("");

            const data = new FormData();
            data.append("image", croppedFile);

            await profileApi.uploadProfileImage(data);

            setCropImage(null);

            if (cropUrlRef.current) {
                URL.revokeObjectURL(cropUrlRef.current);
                cropUrlRef.current = null;
            }

            await loadProfileImage();

            setSuccess("Profile picture updated successfully.");
        } catch (err) {
            console.error("Image upload error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to upload profile picture."
            );
        } finally {
            setUploading(false);
        }
    };

    // STEP 3: Cancel without uploading.
    const handleCropCancel = () => {
        setCropImage(null);

        if (cropUrlRef.current) {
            URL.revokeObjectURL(cropUrlRef.current);
            cropUrlRef.current = null;
        }
    };

    const handleDeleteImage = async () => {
        try {
            setUploading(true);
            setError("");
            setSuccess("");

            await profileApi.deleteProfileImage();

            setImageUrl(prev => {
                if (prev) URL.revokeObjectURL(prev);
                return "";
            });

            setSuccess("Profile picture removed successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to remove profile picture."
            );
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async e => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const payload = {
                firstName: form.firstName.trim(),
                lastName: form.lastName.trim(),
                phoneNumber: form.phoneNumber.trim(),
                address: form.address.trim(),
                city: form.city.trim(),
                state: form.state.trim(),
                country: form.country.trim(),
                postalCode: form.postalCode.trim()
            };

            const res = await profileApi.updateProfile(payload);
            const updated = getProfileData(res);

            setProfile(updated);
            setForm(getFormData(updated));

            if (setUser) {
                setUser(prev => ({
                    ...prev,
                    fullName: updated.fullName,
                    firstName: updated.firstName,
                    lastName: updated.lastName,
                    phoneNumber: updated.phoneNumber
                }));
            }

            setEditing(false);
            setSuccess("Profile updated successfully.");
        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.message ||
                "Unable to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="profile-loading">
                    <LoaderCircle size={32} className="loading-icon" />
                    <p>Loading your profile...</p>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main className="profile-page">
                <div className="profile-container">
                    <div className="profile-heading">
                        <div>
                            <span className="profile-label">MY ACCOUNT</span>
                            <h1>My Profile</h1>
                            <p>Manage your personal information and account details.</p>
                        </div>

                        {!editing && (
                            <button className="profile-edit-btn" onClick={handleEdit}>
                                <Edit3 size={17} />
                                Edit Profile
                            </button>
                        )}
                    </div>

                    {error && (
                        <div className="profile-alert error-alert">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="profile-alert success-alert">
                            {success}
                        </div>
                    )}

                    <div className="profile-content">
                        <section className="profile-sidebar">
                            <div className="profile-avatar-wrapper">
                                {imageUrl ? (
                                    <img
                                        src={imageUrl}
                                        alt="Profile"
                                        className="profile-avatar-image"
                                    />
                                ) : (
                                    <div className="profile-avatar">
                                        <UserRound size={48} />
                                    </div>
                                )}

                                <button
                                    type="button"
                                    className="profile-camera-btn"
                                    onClick={() => fileInput.current?.click()}
                                    disabled={uploading}
                                    title="Change profile picture"
                                >
                                    {uploading ? (
                                        <LoaderCircle size={17} className="loading-icon" />
                                    ) : (
                                        <Camera size={17} />
                                    )}
                                </button>

                                <input
                                    ref={fileInput}
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    hidden
                                    onChange={handleImageSelect}
                                />
                            </div>

                            {imageUrl && (
                                <button
                                    type="button"
                                    className="profile-remove-image"
                                    onClick={handleDeleteImage}
                                    disabled={uploading}
                                >
                                    <Trash2 size={14} />
                                    Remove Photo
                                </button>
                            )}

                            <h2>{profile.firstName} {profile.lastName}</h2>
                            <p className="profile-email">{profile.email}</p>

                            <div className="profile-role">
                                <ShieldCheck size={16} />
                                {profile.role || "USER"}
                            </div>

                            <div className="profile-sidebar-divider"></div>

                            <div className="profile-sidebar-info">
                                <div>
                                    <Mail size={17} />
                                    <span>
                                        <strong>Email Address</strong>
                                        {profile.email || "Not provided"}
                                    </span>
                                </div>

                                <div>
                                    <Phone size={17} />
                                    <span>
                                        <strong>Phone Number</strong>
                                        {profile.phoneNumber || "Not provided"}
                                    </span>
                                </div>

                                <div>
                                    <MapPin size={17} />
                                    <span>
                                        <strong>Address</strong>
                                        {[
                                            profile.address,
                                            profile.city,
                                            profile.state,
                                            profile.country,
                                            profile.postalCode
                                        ].filter(Boolean).join(", ") || "Not provided"}
                                    </span>
                                </div>
                            </div>
                        </section>

                        <section className="profile-details">
                            <div className="profile-section-heading">
                                <div>
                                    <h2>Personal Information</h2>
                                    <p>Keep your account information up to date.</p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="profile-form-grid">
                                    <div className="profile-field">
                                        <label>First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={form.firstName}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            required
                                            minLength={2}
                                            maxLength={50}
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={form.lastName}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            required
                                            maxLength={50}
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            value={form.email}
                                            disabled
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phoneNumber"
                                            value={form.phoneNumber}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            required
                                            pattern="[0-9]{10,15}"
                                            maxLength={15}
                                        />
                                    </div>

                                    <div className="profile-field full-width">
                                        <label>Address</label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={form.address}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            required
                                            maxLength={255}
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={form.city}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            required
                                            maxLength={50}
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>State</label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={form.state}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            required
                                            maxLength={50}
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>Country</label>
                                        <input
                                            type="text"
                                            name="country"
                                            value={form.country}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            required
                                            maxLength={50}
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label>Postal Code</label>
                                        <input
                                            type="text"
                                            name="postalCode"
                                            value={form.postalCode}
                                            onChange={handleChange}
                                            disabled={!editing}
                                            required
                                            maxLength={15}
                                        />
                                    </div>
                                </div>

                                {editing && (
                                    <div className="profile-form-actions">
                                        <button
                                            type="button"
                                            className="profile-cancel-btn"
                                            onClick={handleCancel}
                                            disabled={saving}
                                        >
                                            <X size={17} />
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="profile-save-btn"
                                            disabled={saving}
                                        >
                                            {saving ? (
                                                <LoaderCircle size={17} className="loading-icon" />
                                            ) : (
                                                <Save size={17} />
                                            )}
                                            {saving ? "Saving..." : "Save Changes"}
                                        </button>
                                    </div>
                                )}
                            </form>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />

            {cropImage && (
                <ImageCropper
                    image={cropImage}
                    onSave={handleCropSave}
                    onCancel={handleCropCancel}
                    saving={uploading}
                />
            )}
        </>
    );
}

export default Profile;