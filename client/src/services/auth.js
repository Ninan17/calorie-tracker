import axios from 'axios';

// Base URL for backend
const API = axios.create({
  baseURL: 'http://localhost:5000/api/users', // points to the users routes
  headers: {
    'Content-Type': 'application/json', // ensures JSON is sent
  },
});

// Login function
export const login = async (userData) => {
  const res = await API.post('/login', userData); // POST /api/users/login
  return res.data; // expects { token, name, email } from backend
};

// Signup function
export const signup = async (userData) => {
  const res = await API.post('/register', userData); // POST /api/users/register
  return res.data; // expects { token, name, email } from backend
};
