import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/logs', // backend route
});

// Add a log
export const addLog = async (payload, token) => {
  const res = await API.post('/', payload, {
    headers: { Authorization: 'Bearer ' + token },
  });
  return res.data;
};

// Get logs by date
export const getLogsByDate = async (date, token) => {
  const res = await API.get('/', {
    headers: { Authorization: 'Bearer ' + token },
    params: { date },
  });
  return res.data;
};
