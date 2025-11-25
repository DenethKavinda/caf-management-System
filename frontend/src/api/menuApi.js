import axios from "axios";

const API_URL = "http://localhost:5000/api/menu";

export const getMenuItems = () => axios.get(API_URL);

export const addMenuItem = (formData) =>
  axios.post(API_URL, formData, { headers: { "Content-Type": "multipart/form-data" } });

export const updateMenuItem = (id, formData) =>
  axios.put(`${API_URL}/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });

// ✅ Fixed delete function
export const deleteMenuItem = (id) => axios.delete(`${API_URL}/${id}`);
