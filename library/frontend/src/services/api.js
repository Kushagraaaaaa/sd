import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const API = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (email, password) =>
    API.post('/auth/login', { email, password }),
  register: (email, password, name) =>
    API.post('/auth/register', { email, password, name }),
};

export const bookAPI = {
  getAllBooks: () => API.get('/books'),
  getBookById: (id) => API.get(`/books/${id}`),
  createBook: (bookData) => API.post('/books', bookData),
  updateBook: (id, bookData) => API.put(`/books/${id}`, bookData),
  deleteBook: (id) => API.delete(`/books/${id}`),
};

export const issueAPI = {
  getAllIssues: () => API.get('/issues'),
  getActiveIssues: () => API.get('/issues/active'),
  getUserIssues: (userId) => API.get(`/issues/user/${userId}`),
  getIssueById: (id) => API.get(`/issues/${id}`),
  issueBook: (userId, bookId) =>
    API.post('/issues/issue', null, { params: { userId, bookId } }),
  returnBook: (issueId) => API.post(`/issues/return/${issueId}`),
};

export default API;
