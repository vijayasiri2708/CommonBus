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
    try {
      console.log("Search button clicked!");
      console.log("ROUTES SENT:", travellers);
      const result = await searchBuses({
        routes: travellers,
      });
      console.log("SEARCH API RESPONSE:", result);

      setBuses(result.data);
    } catch (error) {
      console.error(error);
      alert("Search Failed");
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
            onClick={decreaseTraveller}
            className="w-12 h-12 rounded-full bg-red-100 text-red-600 text-2xl font-bold"
          >
            -
          </button>

          <div className="text-2xl font-bold">
            {travellers.length}
          </div>

          <button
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
            onFromChange={(value) => updateFrom(index, value)}
            onToChange={(value) => updateTo(index, value)}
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
          className="w-full border rounded-xl p-4"
        />
      </div>

      {/* Search Button */}
      <button
        onClick={handleSearch}
        className="mt-8 w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl text-lg font-semibold"
      >
        🔍 Find Common Buses
      </button>

      {/* Search Results */}
      {buses.length > 0 && (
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
      )}
    </section>
  );
}

export default SearchSection;