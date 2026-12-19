
import { useState } from "react";
import { addBus } from "../../services/api";

function AddBus() {
  const initialBus = {
    busName: "",
    operator: "",
    busType: "AC",
    seatType: "Seater",
    totalSeats: "",
    availableSeats: "",
    farePerKm: "",
    route: [
      {
        city: "",
        arrivalTime: "",
        departureTime: "",
        distanceFromPrevious: 0,
      },
    ],
  };

  const [bus, setBus] = useState(initialBus);

  const handleChange = (e) => {
    setBus({
      ...bus,
      [e.target.name]: e.target.value,
    });
  };

  const handleRouteChange = (index, field, value) => {
    const updatedRoute = [...bus.route];

    updatedRoute[index] = {
      ...updatedRoute[index],
      [field]: value,
    };

    setBus({
      ...bus,
      route: updatedRoute,
    });
  };

  const addStop = () => {
    setBus({
      ...bus,
      route: [
        ...bus.route,
        {
          city: "",
          arrivalTime: "",
          departureTime: "",
          distanceFromPrevious: 0,
        },
      ],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await addBus(bus);
      alert(response.message);
      setBus(initialBus);
    } catch (error) {
      console.error(error);
      alert("Failed to add bus");
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-8">
        Add New Bus
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-5"
      >
        <input
          type="text"
          name="busName"
          placeholder="Bus Name"
          value={bus.busName}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl"
          required
        />

        <input
          type="text"
          name="operator"
          placeholder="Operator Name"
          value={bus.operator}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl"
          required
        />

        <select
          name="busType"
          value={bus.busType}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl"
        >
          <option>AC</option>
          <option>Non AC</option>
        </select>

        <select
          name="seatType"
          value={bus.seatType}
          onChange={handleChange}
          className="w-full border p-4 rounded-xl"
        >
          <option>Seater</option>
          <option>Sleeper</option>
        </select>

        <input
          type="number"
          name="totalSeats"
          placeholder="Total Seats"
          value={bus.totalSeats}
          onChange={handleChange}
          min="1"
          className="w-full border p-4 rounded-xl"
          required
        />

        <input
          type="number"
          name="availableSeats"
          placeholder="Available Seats"
          value={bus.availableSeats}
          onChange={handleChange}
          min="0"
          className="w-full border p-4 rounded-xl"
          required
        />

        <input
          type="number"
          name="farePerKm"
          placeholder="Fare Per KM"
          value={bus.farePerKm}
          onChange={handleChange}
          min="0"
          step="0.01"
          className="w-full border p-4 rounded-xl"
          required
        />

        <h2 className="text-2xl font-bold mt-8">
          Route Details
        </h2>

        {bus.route.map((stop, index) => (
          <div
            key={index}
            className="border rounded-xl p-5 space-y-4"
          >
            <h3 className="font-bold">
              Stop {index + 1}
            </h3>

            <input
              type="text"
              placeholder="City"
              value={stop.city}
              onChange={(e) =>
                handleRouteChange(index, "city", e.target.value)
              }
              className="w-full border p-3 rounded-xl"
              required
            />

            <input
              type="time"
              value={stop.arrivalTime}
              onChange={(e) =>
                handleRouteChange(index, "arrivalTime", e.target.value)
              }
              className="w-full border p-3 rounded-xl"
              required
            />

            <input
              type="time"
              value={stop.departureTime}
              onChange={(e) =>
                handleRouteChange(index, "departureTime", e.target.value)
              }
              className="w-full border p-3 rounded-xl"
              required
            />

            <input
              type="number"
              placeholder="Distance from Previous Stop (KM)"
              value={stop.distanceFromPrevious}
              min="0"
              step="0.1"
              onChange={(e) =>
                handleRouteChange(
                  index,
                  "distanceFromPrevious",
                  Number(e.target.value)
                )
              }
              className="w-full border p-3 rounded-xl"
              required
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addStop}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          + Add Stop
        </button>

        <button
          type="submit"
          className="block bg-green-600 text-white px-8 py-4 rounded-xl mt-6"
        >
          Save Bus
        </button>
      </form>
    </div>
  );
}

export default AddBus;
