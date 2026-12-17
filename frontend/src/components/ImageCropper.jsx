import { useState } from "react";
import Cropper from "react-easy-crop";
import { X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import "../styles/ImageCropper.css";

function createCroppedImage(imageSrc, pixelCrop) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.src = imageSrc;

        image.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");

            canvas.width = 512;
            canvas.height = 512;

            ctx.drawImage(
                image,
                pixelCrop.x,
                pixelCrop.y,
                pixelCrop.width,
                pixelCrop.height,
                0,
                0,
                512,
                512
            );

            canvas.toBlob(blob => {
                if (!blob) {
                    reject(new Error("Unable to crop image."));
                    return;
                }

                resolve(
                    new File([blob], "profile-picture.jpg", {
                        type: "image/jpeg"
                    })
                );
            }, "image/jpeg", 0.9);
        };

        image.onerror = () => reject(new Error("Unable to load image."));
    });
}

function ImageCropper({ image, onSave, onCancel, saving = false }) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
    const [error, setError] = useState("");

    const handleCropComplete = (_, croppedPixels) => {
        setCroppedAreaPixels(croppedPixels);
    };

    const handleSave = async () => {
        if (!croppedAreaPixels) {
            setError("Please wait for the image to load.");
            return;
        }

        try {
            setError("");
            const croppedFile = await createCroppedImage(image, croppedAreaPixels);
            await onSave(croppedFile);
        } catch (err) {
            setError(err.message || "Unable to process image.");
        }
    };

    const resetCrop = () => {
        setCrop({ x: 0, y: 0 });
        setZoom(1);
    };

    return (
        <div className="crop-overlay">
            <div className="crop-modal">
                <div className="crop-header">
                    <div>
                        <h2>Adjust Profile Picture</h2>
                        <p>Drag and zoom to position your picture.</p>
                    </div>

                    <button
                        type="button"
                        className="crop-close"
                        onClick={onCancel}
                        disabled={saving}
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="crop-container">
                    <Cropper
                        image={image}
                        crop={crop}
                        zoom={zoom}
                        aspect={1}
                        cropShape="round"
                        showGrid={false}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={handleCropComplete}
                        minZoom={1}
                        maxZoom={3}
                    />
                </div>

                <div className="crop-controls">
                    <ZoomOut size={19} />

                    <input
                        type="range"
                        min="1"
                        max="3"
                        step="0.1"
                        value={zoom}
                        onChange={e => setZoom(Number(e.target.value))}
                    />

                    <ZoomIn size={19} />

                    <button
                        type="button"
                        className="crop-reset"
                        onClick={resetCrop}
                        disabled={saving}
                        title="Reset crop"
                    >
                        <RotateCcw size={17} />
                    </button>
                </div>

                {error && <p className="crop-error">{error}</p>}

                <div className="crop-actions">
                    <button
                        type="button"
                        className="crop-cancel-btn"
                        onClick={onCancel}
                        disabled={saving}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className="crop-save-btn"
                        onClick={handleSave}
                        disabled={saving}
                    >
                        {saving ? "Uploading..." : "Save Photo"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ImageCropper;