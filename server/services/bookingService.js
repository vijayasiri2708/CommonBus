
import Booking from "../models/Booking.js";
import Bus from "../models/Bus.js";

// Create Booking
export const createBookingService = async (bookingData) => {
  const passengerCount = bookingData.passengers?.length || 0;

  if (passengerCount === 0) {
    throw new Error("At least one passenger is required");
  }

  const bus = await Bus.findById(bookingData.bus);

  if (!bus) {
    throw new Error("Bus not found");
  }

  // Calculate each passenger's fare using the bus route
  const passengersWithFare = bookingData.passengers.map((passenger) => {
    const fromIndex = bus.route.findIndex(
      (stop) =>
        stop.city.trim().toLowerCase() ===
        passenger.from?.trim().toLowerCase()
    );

    const toIndex = bus.route.findIndex(
      (stop) =>
        stop.city.trim().toLowerCase() ===
        passenger.to?.trim().toLowerCase()
    );

    if (
      fromIndex === -1 ||
      toIndex === -1 ||
      fromIndex >= toIndex
    ) {
      throw new Error(
        `Invalid route for passenger ${passenger.name}`
      );
    }

    let distance = 0;

    for (let i = fromIndex + 1; i <= toIndex; i++) {
      distance += Number(bus.route[i].distanceFromPrevious || 0);
    }

    if (distance <= 0) {
      throw new Error("Route distance is missing. Please update bus route distances.");
    }

    const fare = distance * Number(bus.farePerKm);

    return {
      ...passenger.toObject?.() || passenger,
      from: bus.route[fromIndex].city,
      to: bus.route[toIndex].city,
      fare,
    };
  });

  const totalPassengerFare = passengersWithFare.reduce(
    (sum, passenger) => sum + passenger.fare,
    0
  );

  const platformFee = 30;
  const totalFare = totalPassengerFare + platformFee;

  // Decrease available seats
  const updatedBus = await Bus.findOneAndUpdate(
    {
      _id: bookingData.bus,
      availableSeats: { $gte: passengerCount },
    },
    {
      $inc: { availableSeats: -passengerCount },
    },
    { new: true }
  );

  if (!updatedBus) {
    throw new Error("Insufficient available seats");
  }

  try {
    const newBookingData = {
      ...bookingData,
      passengers: passengersWithFare,
      totalFare,
    };

    return await Booking.create(newBookingData);
  } catch (error) {
    // Restore seats if booking creation fails
    await Bus.findByIdAndUpdate(bookingData.bus, {
      $inc: { availableSeats: passengerCount },
    });

    throw error;
  }
};

// Get Bookings of a User
export const getUserBookingsService = async (userId) => {
  return await Booking.find({ user: userId })
    .populate("bus")
    .sort({ createdAt: -1 });
};

// Cancel Booking
export const cancelBookingService = async (bookingId) => {
  const booking = await Booking.findByIdAndDelete(bookingId);

  if (!booking) {
    throw new Error("Booking not found");
  }

  await Bus.findByIdAndUpdate(booking.bus, {
    $inc: { availableSeats: booking.passengers.length },
  });

  return booking;
};

// Get Booked Seats
export const getBookedSeatsService = async (busId) => {
  const bookings = await Booking.find({ bus: busId });

  const bookedSeats = [];

  bookings.forEach((booking) => {
    booking.passengers.forEach((passenger) => {
      bookedSeats.push(passenger.seat);
    });
  });

  return bookedSeats;
};
