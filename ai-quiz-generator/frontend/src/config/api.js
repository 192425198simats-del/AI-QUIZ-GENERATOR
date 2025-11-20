// API Configuration
const API_BASE_URL = 'http://127.0.0.1:5000/api';

export const API_ENDPOINTS = {
  upload: `${API_BASE_URL}/upload`,
  generateQuiz: `${API_BASE_URL}/generate_quiz`,
  evaluate: `${API_BASE_URL}/evaluate`,
};

export const API_CONFIG = {
  timeout: 120000, // 2 minutes for AI generation
  headers: {
    'Content-Type': 'application/json',
  },
};

export default API_BASE_URL;
