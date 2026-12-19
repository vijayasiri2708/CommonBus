const buses = [
  {
    busName: "Orange Travels",
    operator: "Orange",
    busType: "AC",
    seatType: "Sleeper",
    totalSeats: 40,
    availableSeats: 32,
    farePerKm: 2.5,

    route: [
      {
        city: "Hyderabad",
        arrivalTime: "06:00",
        departureTime: "06:10",
      },
      {
        city: "Suryapet",
        arrivalTime: "08:00",
        departureTime: "08:10",
      },
      {
        city: "Vijayawada",
        arrivalTime: "10:30",
        departureTime: "10:40",
      },
      {
        city: "Guntur",
        arrivalTime: "11:30",
        departureTime: "11:40",
      },
      {
        city: "Ongole",
        arrivalTime: "13:00",
        departureTime: "13:10",
      },
      {
        city: "Nellore",
        arrivalTime: "15:00",
        departureTime: "15:10",
      },
      {
        city: "Chennai",
        arrivalTime: "18:00",
        departureTime: "18:10",
      }
    ]
  }
];

export default buses;