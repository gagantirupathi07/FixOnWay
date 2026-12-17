import api from "../services/api";

const profileApi = {
    getProfile: () => api.get("/profile"),

    updateProfile: data => api.put("/profile", data),

    uploadProfileImage: data => api.post("/profile/image", data, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    }),

    getProfileImage: () => api.get("/profile/image", {
        responseType: "blob"
    }),

    deleteProfileImage: () => api.delete("/profile/image")
};

export default profileApi;