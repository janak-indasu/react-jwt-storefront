import axios from "axios";

const API_URL = "http://localhost:5000";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return { headers: { Authorization: `Bearer ${token}` } };
};

export const getUsers = () => axios.get(`${API_URL}/users`, getAuthHeader());
export const createUser = (data) => axios.post(`${API_URL}/users`, data, getAuthHeader());
export const updateUser = (id, data) => axios.put(`${API_URL}/users/${id}`, data, getAuthHeader());
export const deleteUser = (id) => axios.delete(`${API_URL}/users/${id}`, getAuthHeader());
    