import API from './api';
export const createFood = (payload, token) => API.post('/foods', payload, { headers: { Authorization: 'Bearer ' + token } }).then(r=>r.data);
export const getFoods = (token) => API.get('/foods', { headers: { Authorization: 'Bearer ' + token } }).then(r=>r.data);
