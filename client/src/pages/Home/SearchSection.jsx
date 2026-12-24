
import { useState } from "react";
import TravellerCard from "../../components/forms/TravellerCard";
import { searchBuses } from "../../services/api";
import BusCard from "../../components/bus/BusCard";

function SearchSection() {
  const [travellers, setTravellers] = useState([
    {
      from: "",
      to: "",
    },
  ]);

  const [buses, setBuses] = useState([]);
  const [journeyDate, setJourneyDate] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Get today's local date
  const currentDate = new Date();

  const today =
    currentDate.getFullYear() +
    "-" +
    String(currentDate.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(currentDate.getDate()).padStart(2, "0");

  const increaseTraveller = () => {
    setTravellers([
      ...travellers,
      {
        from: "",
        to: "",
      },
    ]);
  };

  const decreaseTraveller = () => {
    if (travellers.length > 1) {
      setTravellers(travellers.slice(0, -1));
    }
  };

  const updateFrom = (index, value) => {
    const updated = [...travellers];
    updated[index].from = value;
    setTravellers(updated);
  };

  const updateTo = (index, value) => {
    const updated = [...travellers];
    updated[index].to = value;
    setTravellers(updated);
  };

  const handleSearch = async () => {
    // Validate journey date
    if (!journeyDate) {
      alert("Please select your journey date");
      return;
    }

    if (journeyDate < today) {
      alert(
        "Past dates are not allowed. Please select today or a future date."
      );
      return;
    }

    // Validate routes
    const invalidRoute = travellers.some(
      (traveller) => !traveller.from || !traveller.to
    );

    if (invalidRoute) {
      alert("Please select both source and destination for every route.");
      return;
    }

    setHasSearched(true);
    setBuses([]);

    try {
      console.log("Search button clicked!");
      console.log("ROUTES SENT:", travellers);

      const result = await searchBuses({
        routes: travellers,
      });

      console.log("SEARCH API RESPONSE:", result);

      setBuses(result.data || []);

    } catch (error) {
      console.error(error);
      setBuses([]);
      alert("Search Failed. Please try again.");
    }
  };

  return (
    <section className="max-w-6xl mx-auto -mt-16 relative z-10 bg-white rounded-3xl shadow-2xl p-8">

      <h2 className="text-3xl font-bold mb-8">
        Find Your Common Bus
      </h2>

      {/* Traveller Count */}
      <div className="mb-10">
        <label className="block text-lg font-semibold mb-4">
          How many routes do you want to combine?
        </label>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={decreaseTraveller}
            className="w-12 h-12 rounded-full bg-red-100 text-red-600 text-2xl font-bold"
          >
            -
          </button>

          <div className="text-2xl font-bold">
            {travellers.length}
          </div>

          <button
            type="button"
            onClick={increaseTraveller}
            className="w-12 h-12 rounded-full bg-red-600 text-white text-2xl font-bold"
          >
            +
          </button>
        </div>
      </div>

      {/* Traveller Cards */}
      <div className="space-y-6">
        {travellers.map((traveller, index) => (
          <TravellerCard
            key={index}
            title={`Route ${index + 1}`}
            from={traveller.from}
            to={traveller.to}
            onFromChange={(value) =>
              updateFrom(index, value)
            }
            onToChange={(value) =>
              updateTo(index, value)
            }
          />
        ))}
      </div>

      {/* Journey Date */}
      <div className="mt-8">
        <label className="block font-semibold mb-2">
          Journey Date
        </label>

        <input
          type="date"
          min={today}
          value={journeyDate}
          onChange={(e) => {
            setJourneyDate(e.target.value);
            setHasSearched(false);
          }}
          required
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-500"
        />

        <p className="text-sm text-gray-500 mt-2">
          You can select today or any future date.
        </p>
      </div>

      {/* Search Button */}
      <button
        type="button"
        onClick={handleSearch}
        className="mt-8 w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl text-lg font-semibold transition"
      >
        🔍 Find Common Buses
      </button>

      {/* Search Results */}
      {hasSearched && (
        buses.length > 0 ? (
          <div className="mt-10">
            <h2 className="text-2xl font-bold mb-6">
              Available Buses
            </h2>

            {buses.map((bus) => (
              <BusCard
                key={bus._id}
                bus={bus}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">
              🚌
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              No Common Route Buses Found!
            </h2>

            <p className="text-gray-600">
              Sorry, no buses are available for the selected routes.
              Please try another route.
            </p>
          </div>
        )
      )}

    </section>
  );
}

export default SearchSection;
