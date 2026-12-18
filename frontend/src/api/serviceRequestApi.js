import api from "../services/api";

const serviceRequestApi = {
    create: data => api.post("/service-requests", data),
    getAll: () => api.get("/service-requests"),
    getOne: id => api.get(`/service-requests/${id}`),
    cancel: id => api.patch(`/service-requests/${id}/cancel`)
};

export default serviceRequestApi;