import api from "../api/axios";

const AUTH_API = "/Authentication";

const login = async (payload) => {
  const response = await api.post(`${AUTH_API}/login`, payload);
  return response.data;
};

const logout = () => {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");
};

export {
  login,
  logout
}