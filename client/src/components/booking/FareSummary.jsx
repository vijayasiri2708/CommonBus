
import { useNavigate } from "react-router-dom";
import { createBooking } from "../../services/api";

function FareSummary({ bus, selectedSeats, passengers }) {
  const navigate = useNavigate();
  const platformFee = 30;

  const calculateFare = (passenger) => {
    if (!passenger?.from || !passenger?.to) return 0;

    const fromIndex = bus.route.findIndex(
      (stop) => stop.city === passenger.from
    );

    const toIndex = bus.route.findIndex(
      (stop) => stop.city === passenger.to
    );

    if (fromIndex === -1 || toIndex === -1 || fromIndex >= toIndex) {
      return 0;
    }

    let distance = 0;

    for (let i = fromIndex + 1; i <= toIndex; i++) {
      distance += Number(bus.route[i].distanceFromPrevious || 0);
    }

    return distance * Number(bus.farePerKm);
  };

  const passengerFares = selectedSeats.map((seat) => ({
    seat,
    fare: calculateFare(passengers[seat]),
  }));

  const totalPassengerFare = passengerFares.reduce(
    (sum, item) => sum + item.fare,
    0
  );

  const total =
    totalPassengerFare + (selectedSeats.length > 0 ? platformFee : 0);

  const handleBooking = async () => {
    try {
      if (selectedSeats.length === 0) {
        alert("Please select at least one seat.");
        return;
      }

      const passengerList = selectedSeats.map((seat) => ({
        seat,
        name: passengers[seat]?.name,
        age: Number(passengers[seat]?.age),
        gender: passengers[seat]?.gender,
        from: passengers[seat]?.from,
        to: passengers[seat]?.to,
        fare: calculateFare(passengers[seat]),
      }));

      for (const passenger of passengerList) {
        if (
          !passenger.name ||
          !passenger.age ||
          !passenger.gender ||
          !passenger.from ||
          !passenger.to ||
          passenger.fare <= 0
        ) {
          alert("Please fill all passenger details and select a valid route.");
          return;
        }
      }

      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Please login first.");
        return;
      }

      const bookingData = {
        bookingId: `CB${Date.now()}`,
        user: user.id || user._id,
        bus: bus._id,
        passengers: passengerList,
        totalFare: total,
        journeyDate: new Date(),
      };

      const response = await createBooking(bookingData);

      if (response.success) {
        navigate("/booking-success", {
          state: {
            bookingId: bookingData.bookingId,
            busName: bus.busName,
            seats: selectedSeats,
            passengers: passengerList,
            totalFare: total,
          },
        });
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Booking Failed");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Fare Summary</h2>

      {passengerFares.map((item) => (
        <div key={item.seat} className="flex justify-between mb-3">
          <span>Seat {item.seat}</span>
          <span>₹{item.fare.toFixed(2)}</span>
        </div>
      ))}

      <hr className="my-4" />

      <div className="flex justify-between mb-3">
        <span>Passenger Fare</span>
        <span>₹{totalPassengerFare.toFixed(2)}</span>
      </div>

      {selectedSeats.length > 0 && (
        <div className="flex justify-between mb-3">
          <span>Platform Fee</span>
          <span>₹{platformFee}</span>
        </div>
      )}

      <hr className="my-4" />

      <div className="flex justify-between text-xl font-bold mb-6">
        <span>Total Amount</span>
        <span>₹{total.toFixed(2)}</span>
      </div>

      <button
        onClick={handleBooking}
        className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700"
      >
        Confirm Booking
      </button>
    </div>
  );
}

export default FareSummary;
