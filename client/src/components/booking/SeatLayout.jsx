import { useEffect, useState } from "react";
import { getBookedSeats } from "../../services/api";
import Seat from "./Seat";

function SeatLayout({
  busId,
  selectedSeats,
  setSelectedSeats,
}) {
  const [bookedSeats, setBookedSeats] = useState([]);

  const rows = [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
  ];

  useEffect(() => {
    const fetchBookedSeats = async () => {
      try {
        const response = await getBookedSeats(busId);

        if (response.success) {
          setBookedSeats(response.bookedSeats);
        }
      } catch (error) {
        console.error("Failed to load booked seats", error);
      }
    };

    if (busId) {
      fetchBookedSeats();
    }
  }, [busId]);

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;

    if (selectedSeats.includes(seat)) {
      setSelectedSeats(
        selectedSeats.filter((s) => s !== seat)
      );
    } else {
      setSelectedSeats([
        ...selectedSeats,
        seat,
      ]);
    }
  };

  return (
    <div>

      {/* Driver */}

      <div className="flex justify-end mb-8">
        <div className="border rounded-xl p-4 w-32 text-center bg-gray-100">
          🚌 Driver
        </div>
      </div>

      {/* Seats */}

      <div className="space-y-5">

        {rows.map((row) => (

          <div
            key={row}
            className="flex justify-center gap-4"
          >

            <Seat
              seat={`${row}1`}
              booked={bookedSeats.includes(`${row}1`)}
              selected={selectedSeats.includes(`${row}1`)}
              onClick={() => toggleSeat(`${row}1`)}
            />

            <Seat
              seat={`${row}2`}
              booked={bookedSeats.includes(`${row}2`)}
              selected={selectedSeats.includes(`${row}2`)}
              onClick={() => toggleSeat(`${row}2`)}
            />

            <div className="w-12"></div>

            <Seat
              seat={`${row}3`}
              booked={bookedSeats.includes(`${row}3`)}
              selected={selectedSeats.includes(`${row}3`)}
              onClick={() => toggleSeat(`${row}3`)}
            />

            <Seat
              seat={`${row}4`}
              booked={bookedSeats.includes(`${row}4`)}
              selected={selectedSeats.includes(`${row}4`)}
              onClick={() => toggleSeat(`${row}4`)}
            />

          </div>

        ))}

      </div>

      {/* Legend */}

      <div className="flex justify-center gap-8 mt-10">

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-200 rounded"></div>
          <span>Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-green-500 rounded"></div>
          <span>Selected</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-400 rounded"></div>
          <span>Booked</span>
        </div>

      </div>

      {/* Selected Seats */}

      <div className="mt-10 text-center">

        <h2 className="text-2xl font-bold">
          Selected Seats
        </h2>

        <p className="mt-3 text-lg">
          {selectedSeats.length === 0
            ? "No seat selected"
            : selectedSeats.join(", ")}
        </p>

      </div>

    </div>
  );
}

export default SeatLayout;