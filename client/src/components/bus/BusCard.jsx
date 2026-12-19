import { useNavigate } from "react-router-dom";

function BusCard({ bus }) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate("/booking", {
      state: {
        bus,
      },
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6 mb-6">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-2xl font-bold text-red-600">
            {bus.busName}
          </h2>

          <p className="text-gray-500">
            {bus.busType} • {bus.seatType}
          </p>

        </div>

        <div className="text-right">

          <div className="text-3xl font-bold text-green-600">
            ₹{bus.farePerKm}
          </div>

          <p className="text-sm text-gray-500">
            Per Km
          </p>

        </div>

      </div>

      <hr className="my-5" />

      <div className="grid md:grid-cols-3 gap-4">

        <div>

          <p className="text-gray-500">
            Operator
          </p>

          <h3 className="font-bold">
            {bus.operator}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            Available Seats
          </p>

          <h3 className="font-bold text-green-600">
            {bus.availableSeats}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            Total Seats
          </p>

          <h3 className="font-bold">
            {bus.totalSeats}
          </h3>

        </div>

      </div>

      <div className="mt-6">

        <h3 className="font-bold mb-3">
          Route
        </h3>

        <div className="flex flex-wrap gap-2">

          {bus.route.map((stop) => (
            <span
              key={stop._id}
              className="bg-red-100 text-red-700 px-3 py-2 rounded-full"
            >
              {stop.city}
            </span>
          ))}

        </div>

      </div>

      <div className="flex gap-4 mt-8">

        <button
          className="flex-1 border border-red-600 text-red-600 rounded-xl py-3 hover:bg-red-50"
        >
          View Route
        </button>

        <button
          onClick={handleBookNow}
          className="flex-1 bg-red-600 text-white rounded-xl py-3 hover:bg-red-700"
        >
          Book Now
        </button>

      </div>

    </div>
  );
}

export default BusCard;