import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/tasks';

export const getTasks = () => axios.get(API_URL);
export const createTask = (title) => axios.post(API_URL, { title });
export const updateTask = (id, data) => axios.patch(`${API_URL}/${id}`, data);
export const deleteTask = (id) => axios.delete(`${API_URL}/${id}`);
