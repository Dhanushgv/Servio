import api from "./axiosInstance";

export const servicesApi = {
  getAll:    (params) => api.get("/services/", { params }),
  // Admin
  create:    (data)   => api.post("/services/admin/", data),
  update:    (id, data) => api.patch(`/services/admin/${id}/`, data),
  remove:    (id)     => api.delete(`/services/admin/${id}/`),
};

export const providersApi = {
  getAll:        (params) => api.get("/providers/", { params }),
  getMyProfile:  ()       => api.get("/providers/me/"),
  createProfile: (data)   => api.post("/providers/me/", data),
  updateProfile: (data)   => api.patch("/providers/me/", data),
  getEarnings:   ()       => api.get("/providers/earnings/"),
  // Admin
  adminGetAll:   ()       => api.get("/providers/admin/"),
  adminApprove:  (id, action) => api.patch(`/providers/admin/${id}/approve/`, { action }),
};

export const requestsApi = {
  getAll:       ()          => api.get("/requests/"),
  create:       (data)      => api.post("/requests/", data),
  updateStatus: (id, status) => api.patch(`/requests/${id}/`, { status }),
  remove:       (id)        => api.delete(`/requests/${id}/`),
  // Admin
  adminGetAll:  ()          => api.get("/requests/admin/"),
};

export const reviewsApi = {
  getForProvider: (providerId) => api.get("/reviews/", { params: { provider: providerId } }),
  create:         (data)       => api.post("/reviews/", data),
};
