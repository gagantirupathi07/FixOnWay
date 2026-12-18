import api from "../services/api";

const vehicleApi = {
    getAll: () => api.get("/vehicles"),
    getOne: id => api.get(`/vehicles/${id}`),
    create: data => api.post("/vehicles", data),
    update: (id, data) => api.put(`/vehicles/${id}`, data),
    remove: id => api.delete(`/vehicles/${id}`)
};

export default vehicleApi;