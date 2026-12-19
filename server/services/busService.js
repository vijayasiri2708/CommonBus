import Bus from "../models/Bus.js";

// Get all buses
export const getAllBusesService = async () => {
  return await Bus.find();
};

// Search buses for multiple travellers
export const searchBusService = async (routes) => {
  const buses = await Bus.find();

  const matchedBuses = buses.filter((bus) => {
    const busRoute = bus.route.map((stop) =>
      stop.city.trim().toLowerCase()
    );

    // Every traveller must be satisfied by this bus
    return routes.every((traveller) => {
      const from = traveller.from.toLowerCase().trim();
      const to = traveller.to.toLowerCase().trim();

      const fromIndex = busRoute.indexOf(from);
      const toIndex = busRoute.indexOf(to);

      return (
        fromIndex !== -1 &&
        toIndex !== -1 &&
        fromIndex < toIndex
      );
    });
  });

  return matchedBuses;
};