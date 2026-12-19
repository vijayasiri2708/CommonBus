
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAllBuses, updateBus } from "../../services/api";

function EditBus() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBus = async () => {
      try {
        const result = await getAllBuses();
        const selectedBus = result.data.find(
          (item) => item._id === id
        );

        if (selectedBus) {
          setBus(selectedBus);
        } else {
          alert("Bus not found");
        }
      } catch (error) {
        console.error(error);
        alert("Failed to load bus details");
      } finally {
        setLoading(false);
      }
    };

    fetchBus();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBus((prev) => ({
      ...prev,
      [name]: ["totalSeats", "availableSeats", "farePerKm"].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateBus(id, bus);
      alert("Bus updated successfully");
      navigate("/admin");
    } catch (error) {
      console.error(error);
      alert("Failed to update bus");
    }
  };

  if (loading) return <p>Loading bus details...</p>;
  if (!bus) return <p>Bus not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-8">Edit Bus</h1>

      <form
        onSubmit={handleUpdate}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-5"
      >
        <div>
          <label>Bus Name</label>
          <input
            name="busName"
            value={bus.busName || ""}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded"
          />
        </div>

        <div>
          <label>Operator Name</label>
          <input
            name="operator"
            value={bus.operator || ""}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded"
          />
        </div>

        <div>
          <label>Bus Type</label>
          <select
            name="busType"
            value={bus.busType || "AC"}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          >
            <option value="AC">AC</option>
            <option value="Non AC">Non AC</option>
          </select>
        </div>

        <div>
          <label>Seat Type</label>
          <select
            name="seatType"
            value={bus.seatType || "Seater"}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          >
            <option value="Sleeper">Sleeper</option>
            <option value="Seater">Seater</option>
          </select>
        </div>

        {[
          ["totalSeats", "Total Seats"],
          ["availableSeats", "Available Seats"],
          ["farePerKm", "Fare Per Kilometer"],
        ].map(([name, label]) => (
          <div key={name}>
            <label>{label}</label>
            <input
              type="number"
              name={name}
              value={bus[name] ?? ""}
              onChange={handleChange}
              required
              min="0"
              className="w-full border p-3 rounded"
            />
          </div>
        ))}

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Update Bus
        </button>
      </form>
    </div>
  );
}

export default EditBus;
