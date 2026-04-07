import axios from "axios";

const BASE = "http://localhost:5000";

export const loginUser = (email, password) =>
  axios.post(`${BASE}/auth/login`, { email, password });

export const registerUser = (userData) =>
  axios.post(`${BASE}/auth/register`, userData);

export const fetchUsers = () =>
  axios.get(`${BASE}/users`);

export const likeUser = (userId, likedUserId, skill) =>
  axios.post(`${BASE}/like`, { userId, likedUserId, skill });

export const fetchMatches = (userId) =>
  axios.get(`${BASE}/matches/${userId}`);
