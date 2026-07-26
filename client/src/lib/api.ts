import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("admin");
      if (window.location.pathname.startsWith("/admin") && window.location.pathname !== "/admin/login") {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(err);
  },
);

export default api;

export async function login(email: string, password: string) {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
}

export async function getInquiries(params?: {
  status?: string;
  type?: string;
  q?: string;
  sort?: string;
}) {
  const { data } = await api.get("/inquiries", { params });
  return data;
}

export async function getInquiry(id: string) {
  const { data } = await api.get(`/inquiries/${id}`);
  return data;
}

export async function updateInquiryStatus(id: string, status: string) {
  const { data } = await api.patch(`/inquiries/${id}/status`, { status });
  return data;
}

export async function saveInquiryNotes(id: string, notes: string) {
  const { data } = await api.put(`/inquiries/${id}/notes`, { notes });
  return data;
}

export async function submitContact(form: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  const { data } = await api.post("/contact", form);
  return data;
}

export async function submitQuote(form: {
  name: string;
  email: string;
  phone: string;
  location?: string;
  projectType?: string;
  budget?: string;
  message: string;
}) {
  const { data } = await api.post("/quotes", form);
  return data;
}
