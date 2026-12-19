import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import { getAllBuses } from "../../services/api";
import {
  getAllBuses,
  deleteBus,
} from "../../services/api";

function ManageBuses() {
  const [buses, setBuses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadBuses();
  }, []);

  const loadBuses = async () => {
    try {
      const response = await getAllBuses();
      setBuses(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this bus?"
    );

    if (!confirmDelete) return;

    try {
      const response = await deleteBus(id);

      alert(response.message);

      loadBuses();
    } catch (error) {
      console.error(error);
      alert("Failed to delete bus");
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Manage Buses
        </h1>

        <button
          onClick={() => navigate("/admin/add-bus")}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl"
        >
          + Add Bus
        </button>
      </div>

      <div className="overflow-x-auto bg-white rounded-2xl shadow">
        <table className="w-full">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="p-4">Bus</th>
              <th>Operator</th>
              <th>Type</th>
              <th>Seats</th>
              <th>Fare/KM</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {buses.map((bus) => (
              <tr
                key={bus._id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">
                  {bus.busName}
                </td>

                <td>{bus.operator}</td>

                <td>
                  {bus.busType} | {bus.seatType}
                </td>

                <td>
                  {bus.availableSeats}/{bus.totalSeats}
                </td>

                <td>₹{bus.farePerKm}</td>

                <td className="space-x-2">
                  <button
                    onClick={() =>
                      navigate(`/admin/edit-bus/${bus._id}`)
                    }
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(bus._id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {buses.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="text-center p-8"
                >
                  No buses available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageBuses;