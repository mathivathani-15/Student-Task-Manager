import axios from "axios";
import { API_BASE_URL } from "../config";

// Get all tasks
export const getTasks = async () => {
  return axios.get(`${API_BASE_URL}/api/tasks`);
};

// Get task by ID
export const getTaskById = async (id) => {
  return axios.get(`${API_BASE_URL}/api/tasks/${id}`);
};

// Create a new task
export const createTask = async (taskData) => {
  return axios.post(`${API_BASE_URL}/api/tasks`, taskData);
};

// Update a task
export const updateTask = async (id, taskData) => {
  return axios.put(`${API_BASE_URL}/api/tasks/${id}`, taskData);
};

// Delete a task
export const deleteTask = async (id) => {
  return axios.delete(`${API_BASE_URL}/api/tasks/${id}`);
};
