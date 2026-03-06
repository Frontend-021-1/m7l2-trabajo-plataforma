import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://reqres.in/api',
  headers: {
    'x-api-key': import.meta.env.VITE_API_KEY,
  },
});

export default apiClient;
