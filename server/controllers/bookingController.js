import {
  createBookingService,
  getBookedSeatsService,
  getUserBookingsService,
  cancelBookingService,
} from "../services/bookingService.js";

// Create Booking
export const createBooking = async (req, res) => {
  try {
    const booking = await createBookingService(req.body);

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Booked Seats
export const getBookedSeats = async (req, res) => {
  try {
    const { busId } = req.params;

    const bookedSeats = await getBookedSeatsService(busId);

    res.status(200).json({
      success: true,
      bookedSeats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get User Bookings
export const getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;

    const bookings = await getUserBookingsService(userId);

    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    await cancelBookingService(bookingId);

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};