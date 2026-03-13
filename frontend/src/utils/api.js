// Centralized API utility for Sumithra Makeover Backend
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getHeaders = () => {
  const token = localStorage.getItem("sm_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// ── Services ──────────────────────────────────────────────────
export const fetchServices = async (category = "") => {
  const url = category
    ? `${BASE_URL}/services?category=${category}`
    : `${BASE_URL}/services`;
  const res = await fetch(url);
  const data = await res.json();
  return data.data || [];
};

// ── Offers ────────────────────────────────────────────────────
export const fetchOffers = async () => {
  const res = await fetch(`${BASE_URL}/offers?isActive=true`);
  const data = await res.json();
  return data.data || [];
};

// ── Gallery ───────────────────────────────────────────────────
export const fetchGallery = async (category = "") => {
  const url = category
    ? `${BASE_URL}/gallery?category=${category}`
    : `${BASE_URL}/gallery`;
  const res = await fetch(url);
  const data = await res.json();
  return data.data || [];
};

// ── Appointments ──────────────────────────────────────────────
export const bookAppointment = async (formData) => {
  const res = await fetch(`${BASE_URL}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  return await res.json();
};

// ── Contact ───────────────────────────────────────────────────
export const submitContact = async (formData) => {
  const res = await fetch(`${BASE_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  return await res.json();
};

// ── Auth ──────────────────────────────────────────────────────
export const adminLogin = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return await res.json();
};
