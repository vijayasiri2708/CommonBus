import { useLocation, useNavigate } from "react-router-dom";

function BookingSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  if (!booking) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-bold">
          No Booking Found
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-2xl">

        <h1 className="text-4xl font-bold text-green-600 mb-6">
          🎉 Booking Successful
        </h1>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span>Booking ID</span>
            <strong>{booking.bookingId}</strong>
          </div>

          <div className="flex justify-between">
            <span>Bus</span>
            <strong>{booking.busName}</strong>
          </div>

          <div className="flex justify-between">
            <span>Seats</span>
            <strong>{booking.seats.join(", ")}</strong>
          </div>

          <div className="flex justify-between">
            <span>Total Fare</span>
            <strong>₹{booking.totalFare}</strong>
          </div>

        </div>

        <div className="mt-8">

          <h2 className="font-bold text-xl mb-4">
            Passenger Details
          </h2>

          {booking.passengers.map((passenger) => (
            <div
              key={passenger.seat}
              className="border rounded-xl p-4 mb-3"
            >
              <p><strong>Seat:</strong> {passenger.seat}</p>
              <p><strong>Name:</strong> {passenger.name}</p>
              <p><strong>Age:</strong> {passenger.age}</p>
              <p><strong>Gender:</strong> {passenger.gender}</p>
            </div>
          ))}

        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-8 w-full bg-red-600 text-white rounded-xl py-4"
        >
          Back to Home
        </button>

      </div>

    </div>
  );
}

export default BookingSuccess;