import api from "./axiosInstance";

export const authApi = {
  login:  (credentials) => api.post("/users/login/",  credentials),
  signup: (userData)    => api.post("/users/signup/", userData),
};
