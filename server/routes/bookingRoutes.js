import express from "express";

import {
  createBooking,
  getBookedSeats,
  getUserBookings,
  cancelBooking,
} from "../controllers/bookingController.js";

const router = express.Router();

// Create Booking
router.post("/", createBooking);

// Get Booked Seats of a Bus
router.get("/:busId/booked-seats", getBookedSeats);

// Get All Bookings of a User
router.get("/user/:userId", getUserBookings);
router.delete("/:bookingId", cancelBooking);

export default router;