import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});
// Search buses
export const searchBuses = async (searchData) => {
  const response = await API.post("/buses/search", searchData);
  return response.data;
};

// Create booking
export const createBooking = async (bookingData) => {
  const response = await API.post("/bookings", bookingData);
  return response.data;
};

// Get booked seats
export const getBookedSeats = async (busId) => {
  const response = await API.get(`/bookings/${busId}/booked-seats`);
  return response.data;
};

// Register user
export const registerUser = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

// Login user
export const loginUser = async (loginData) => {
  const response = await API.post("/auth/login", loginData);
  return response.data;
};
export const getUserBookings = async (userId) => {
  const response = await API.get(
    `/bookings/user/${userId}`
  );

  return response.data;
};
export const cancelBooking = async (bookingId) => {
  const response = await API.delete(
    `/bookings/${bookingId}`
  );

  return response.data;
};
export const addBus = async (busData) => {
  const response = await API.post(
    "/admin/add-bus",
    busData
  );

  return response.data;
};
export const getAllBuses = async () => {
  const response = await API.get("/admin/buses");
  return response.data;
};
export const updateBus = async (id, busData) => {
  const response = await API.put(
    `/admin/buses/${id}`,
    busData
  );

  return response.data;
};
export const deleteBus = async (id) => {
  const response = await API.delete(`/admin/buses/${id}`);
  return response.data;
};
// Get All Users
export const getAllUsers = async () => {
  const response = await API.get("/admin/users");
  return response.data;
};
// Delete User
export const deleteUser = async (id) => {
  const response = await API.delete(`/admin/users/${id}`);
  return response.data;
};
export default API;