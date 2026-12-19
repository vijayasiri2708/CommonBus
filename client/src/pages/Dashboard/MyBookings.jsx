
import { useEffect, useState } from "react";
import {
  getUserBookings,
  cancelBooking,
} from "../../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await getUserBookings(user._id || user.id);
      setBookings(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      const response = await cancelBooking(bookingId);

      if (response.success) {
        alert("Booking cancelled successfully");
        fetchBookings();
      }
    } catch (error) {
      console.error(error);
      alert("Cancellation failed");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-20 text-2xl">
        Loading bookings...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        My Bookings
      </h1>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-semibold">
            No bookings found
          </h2>
          <p className="text-gray-500 mt-3">
            Book your first CommonBus trip.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-red-600">
                    {booking.bus?.busName}
                  </h2>
                  <p className="text-gray-500">
                    Booking ID: {booking.bookingId}
                  </p>
                </div>

                <button
                  onClick={() => handleCancel(booking._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl"
                >
                  Cancel Booking
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <strong>Journey Date</strong>
                  <br />
                  {new Date(
                    booking.journeyDate
                  ).toLocaleDateString()}
                </div>

                <div>
                  <strong>Total Fare</strong>
                  <br />
                  ₹{booking.totalFare}
                </div>

                <div>
                  <strong>Seats</strong>
                  <br />
                  {booking.passengers
                    .map((p) => p.seat)
                    .join(", ")}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold mb-4">
                  Passenger Details
                </h3>

                {booking.passengers.map((p) => (
                  <div
                    key={p.seat}
                    className="border rounded-xl p-4 mb-4"
                  >
                    <p className="font-bold text-lg">
                      Seat {p.seat} - {p.name}
                    </p>

                    <p>
                      {p.age} Years • {p.gender}
                    </p>

                    <p className="mt-2">
                      <strong>Boarding:</strong>{" "}
                      {p.from || "Not available"}
                    </p>

                    <p>
                      <strong>Destination:</strong>{" "}
                      {p.to || "Not available"}
                    </p>

                    <p className="font-bold text-green-700 mt-2">
                      Passenger Fare: ₹
                      {p.fare != null
                        ? Number(p.fare).toFixed(2)
                        : "Not available"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
