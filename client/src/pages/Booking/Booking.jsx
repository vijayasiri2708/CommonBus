import { useLocation } from "react-router-dom";
import { useState } from "react";

import SeatLayout from "../../components/booking/SeatLayout";
import FareSummary from "../../components/booking/FareSummary";
import PassengerDetails from "../../components/booking/PassengerDetails";

function Booking() {

  const location = useLocation();

  const bus = location.state?.bus;

  const [selectedSeats, setSelectedSeats] =
    useState([]);

  const [passengers, setPassengers] =
    useState({});

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-red-600 mb-8">

          Seat Booking

        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-8">

            <div className="bg-white rounded-3xl shadow-xl p-8">


              <SeatLayout
                busId={bus._id}
                selectedSeats={selectedSeats}
                setSelectedSeats={setSelectedSeats}
              />

            </div>

            <PassengerDetails
              bus={bus}
              selectedSeats={selectedSeats}
              passengers={passengers}
              setPassengers={setPassengers}
            />
          </div>

          <FareSummary
            bus={bus}
            selectedSeats={selectedSeats}
            passengers={passengers}
          />
        </div>

      </div>

    </div>

  );

}

export default Booking;