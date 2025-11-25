import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

// Signup
export const signup = async (userData) => {
  try {
    const res = await axios.post(`${API_URL}/signup`, userData);
    return res.data;
  } catch (err) {
    throw err.response.data;
  }
};

// Login
export const login = async (userData) => {
  try {
    const res = await axios.post(`${API_URL}/login`, userData);
    return res.data;
  } catch (err) {
    throw err.response.data;
  }
};
