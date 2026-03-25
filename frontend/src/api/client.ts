import axios from 'axios';

// Proxied via vite to http://localhost:8001
export const client = axios.create({ baseURL: '/' });
