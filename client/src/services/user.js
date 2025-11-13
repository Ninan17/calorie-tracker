import axios from 'axios';

// Signup function
export const signupUser = async (userData) => {
  const res = await axios.post('http://localhost:5000/api/users/register', userData);
  return res.data;
};

// Login function
export const loginUser = async (userData) => {
  const res = await axios.post('http://localhost:5000/api/users/login', userData);
  return res.data;
};
