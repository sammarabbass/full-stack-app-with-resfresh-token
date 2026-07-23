import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
});
// export const authHeader = () =>{
//     const token = localStorage.getItem("token");
//     return {
//         headers:{
//             Authorization: token ? `Bearer ${token}` : ""
//         }
//     }
// }

//  automatically attach access token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// use refresh token when access token expires
API.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem("refreshToken");
        const response = await axios.post(
          "http://localhost:5000/api/auth/refreshToken",
          {
            token: refreshToken,
          },
        );
        const newAccessToken = response.data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return API(originalRequest);
      } catch (err) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  },
);

export default API;
