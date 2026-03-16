import api from "./api";

export async function createBooking(payload) {
  const { data } = await api.post("/bookings", payload);
  return data;
}

export async function fetchUserBookings(userId) {
  const { data } = await api.get(`/bookings/user/${userId}`);
  return data;
}

export async function fetchVendorBookings(vendorId) {
  const { data } = await api.get(`/bookings/vendor/${vendorId}`);
  return data;
}

export async function updateBooking(id, payload) {
  const { data } = await api.put(`/bookings/${id}`, payload);
  return data;
}

