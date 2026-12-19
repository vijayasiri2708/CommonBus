
function PassengerDetails({ bus, selectedSeats, passengers, setPassengers }) {
  const updatePassenger = (seat, field, value) => {
    setPassengers((prev) => ({
      ...prev,
      [seat]: {
        ...prev[seat],
        [field]: value,
      },
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Passenger Details</h2>

      {selectedSeats.length === 0 ? (
        <p>Select seats first.</p>
      ) : (
        selectedSeats.map((seat) => (
          <div key={seat} className="border rounded-xl p-5 mb-6">
            <h3 className="font-bold mb-4">Seat {seat}</h3>

            <input
              type="text"
              placeholder="Passenger Name"
              value={passengers[seat]?.name || ""}
              onChange={(e) =>
                updatePassenger(seat, "name", e.target.value)
              }
              className="w-full border p-3 rounded-xl mb-3"
            />

            <input
              type="number"
              placeholder="Age"
              min="1"
              value={passengers[seat]?.age || ""}
              onChange={(e) =>
                updatePassenger(seat, "age", e.target.value)
              }
              className="w-full border p-3 rounded-xl mb-3"
            />

            <select
              value={passengers[seat]?.gender || ""}
              onChange={(e) =>
                updatePassenger(seat, "gender", e.target.value)
              }
              className="w-full border p-3 rounded-xl mb-3"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <label className="block font-medium mb-2">Boarding Point</label>
            <select
              value={passengers[seat]?.from || ""}
              onChange={(e) =>
                updatePassenger(seat, "from", e.target.value)
              }
              className="w-full border p-3 rounded-xl mb-3"
            >
              <option value="">Select Boarding Point</option>
              {bus.route.map((stop, index) => (
                <option
                  key={index}
                  value={stop.city}
                  disabled={index === bus.route.length - 1}
                >
                  {stop.city}
                </option>
              ))}
            </select>

            <label className="block font-medium mb-2">Destination</label>
            <select
              value={passengers[seat]?.to || ""}
              onChange={(e) =>
                updatePassenger(seat, "to", e.target.value)
              }
              className="w-full border p-3 rounded-xl"
            >
              <option value="">Select Destination</option>
              {bus.route.map((stop, index) => (
                <option
                  key={index}
                  value={stop.city}
                  disabled={
                    index === 0 ||
                    !passengers[seat]?.from ||
                    index <= bus.route.findIndex(
                      (item) => item.city === passengers[seat]?.from
                    )
                  }
                >
                  {stop.city}
                </option>
              ))}
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default PassengerDetails;
