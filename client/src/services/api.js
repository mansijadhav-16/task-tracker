import axios from 'axios';

/**
 * Axios instance pre-configured with base URL and default headers.
 * The base URL reads from Vite's env variable, falling back to the proxy path.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// ─── Request Interceptor ────────────────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ───────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

// ─── Task API Methods ────────────────────────────────────────────────────────

/**
 * Fetch all tasks
 * @returns {Promise<Array>} Array of task objects
 */
export const fetchTasks = async () => {
  const response = await api.get('/tasks');
  return response.data.data;
};

/**
 * Create a new task
 * @param {Object} taskData - { title, description, status }
 * @returns {Promise<Object>} Created task object
 */
export const createTask = async (taskData) => {
  const response = await api.post('/tasks', taskData);
  return response.data.data;
};

/**
 * Update an existing task
 * @param {string} id - MongoDB task ID
 * @param {Object} taskData - Fields to update
 * @returns {Promise<Object>} Updated task object
 */
export const updateTask = async (id, taskData) => {
  const response = await api.put(`/tasks/${id}`, taskData);
  return response.data.data;
};

/**
 * Delete a task by ID
 * @param {string} id - MongoDB task ID
 * @returns {Promise<Object>} Deletion confirmation
 */
export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};

export default api;
