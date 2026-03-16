const { validationResult } = require("express-validator");
const Booking = require("../models/Booking");
const Vendor = require("../models/Vendor");

async function createBooking(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { vendorId, date } = req.body;
  const vendor = await Vendor.findById(vendorId);
  if (!vendor) return res.status(404).json({ message: "Vendor not found" });
  if (!vendor.availability) return res.status(400).json({ message: "Vendor currently unavailable" });

  const booking = await Booking.create({
    userId: req.user.id,
    vendorId,
    date: new Date(date),
    status: "pending",
    paymentStatus: "unpaid",
  });

  return res.status(201).json({ message: "Booking created", booking });
}

async function getUserBookings(req, res) {
  const userId = req.params.id;
  if (req.user.role === "user" && req.user.id !== userId) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const bookings = await Booking.find({ userId })
    .populate("vendorId")
    .sort({ createdAt: -1 });

  return res.json(bookings);
}

async function getVendorBookings(req, res) {
  const vendorId = req.params.id;

  // vendor can only view bookings for vendors they created
  const vendor = await Vendor.findById(vendorId);
  if (!vendor) return res.status(404).json({ message: "Vendor not found" });
  if (req.user.role !== "vendor") return res.status(403).json({ message: "Forbidden" });
  if (vendor.createdBy.toString() !== req.user.id) return res.status(403).json({ message: "Forbidden" });

  const bookings = await Booking.find({ vendorId })
    .populate("userId", "name email")
    .sort({ createdAt: -1 });

  return res.json(bookings);
}

async function updateBooking(req, res) {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  // user can only update their own booking; vendor can update if they own the vendor
  const vendor = await Vendor.findById(booking.vendorId);
  const isUserOwner = req.user.role === "user" && booking.userId.toString() === req.user.id;
  const isVendorOwner = req.user.role === "vendor" && vendor && vendor.createdBy.toString() === req.user.id;

  if (!isUserOwner && !isVendorOwner) return res.status(403).json({ message: "Forbidden" });

  const allowed = {};
  if (req.body.status) allowed.status = req.body.status;
  if (req.body.paymentStatus) allowed.paymentStatus = req.body.paymentStatus;
  if (req.body.date) allowed.date = new Date(req.body.date);

  const updated = await Booking.findByIdAndUpdate(req.params.id, allowed, { new: true, runValidators: true });
  return res.json({ message: "Booking updated", booking: updated });
}

module.exports = { createBooking, getUserBookings, getVendorBookings, updateBooking };

