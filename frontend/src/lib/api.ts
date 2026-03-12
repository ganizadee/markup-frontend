import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  withCredentials: true,
});

// Attach token if available
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('markup_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── Services ────────────────────────────────────────────────────────────────
export const getServices = ()              => api.get('/services');
export const getService  = (slug: string) => api.get(`/services/${slug}`);
export const createService = (data: any)  => api.post('/services', data);
export const updateService = (id: number, data: any) => api.put(`/services/${id}`, data);
export const deleteService = (id: number) => api.delete(`/services/${id}`);

// ─── Projects ────────────────────────────────────────────────────────────────
export const getProjects = ()             => api.get('/projects');
export const getProject  = (id: number)  => api.get(`/projects/${id}`);
export const createProject = (data: FormData) => api.post('/projects', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateProject = (id: number, data: any) => api.put(`/projects/${id}`, data);
export const deleteProject = (id: number) => api.delete(`/projects/${id}`);

// ─── Blogs ───────────────────────────────────────────────────────────────────
export const getBlogs = ()              => api.get('/blogs');
export const getBlog  = (slug: string) => api.get(`/blogs/${slug}`);
export const createBlog = (data: any)  => api.post('/blogs', data);
export const updateBlog = (id: number, data: any) => api.put(`/blogs/${id}`, data);
export const deleteBlog = (id: number) => api.delete(`/blogs/${id}`);

// ─── Stats ───────────────────────────────────────────────────────────────────
export const getStats   = ()           => api.get('/stats');

// ─── Contact ─────────────────────────────────────────────────────────────────
export const submitContact  = (data: any) => api.post('/contact', data);
export const getContacts    = ()          => api.get('/contacts');
export const markContactRead = (id: number) => api.patch(`/contacts/${id}/read`);

// ─── Auth ────────────────────────────────────────────────────────────────────
export const login  = (email: string, password: string) => api.post('/login', { email, password });
export const logout = () => api.post('/logout');

export default api;
