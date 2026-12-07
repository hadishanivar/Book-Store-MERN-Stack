// Base URL for API requests.
// Empty string means "same origin": in development Vite proxies /books and /api
// to the Express server, and in production Express serves the built app itself.
export const API_BASE = import.meta.env.VITE_API_BASE ?? '';
