const express = require("express");
const { body } = require("express-validator");

const {
  createBooking,
  getUserBookings,
  getVendorBookings,
  updateBooking,
} = require("../controllers/bookingController");

const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.post(
  "/",
  requireAuth,
  [body("vendorId").notEmpty(), body("date").notEmpty().withMessage("date required")],
  createBooking
);

router.get("/user/:id", requireAuth, getUserBookings);
router.get("/vendor/:id", requireAuth, getVendorBookings);
router.put("/:id", requireAuth, updateBooking);

module.exports = router;

