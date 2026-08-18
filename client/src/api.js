const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, { headers: { 'Content-Type': 'application/json', ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}), ...options.headers }, ...options, body: options.body ? JSON.stringify(options.body) : undefined });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}
export const api = { portfolio: () => request('/portfolio'), posts: (token) => request('/posts', { token }), post: (slug) => request(`/posts/${slug}`), login: (body) => request('/auth/login', { method: 'POST', body }), createPost: (body, token) => request('/posts', { method: 'POST', body, token }), updatePost: (id, body, token) => request(`/posts/${id}`, { method: 'PUT', body, token }), deletePost: (id, token) => request(`/posts/${id}`, { method: 'DELETE', token }), contact: (body) => request('/contact', { method: 'POST', body }) };
