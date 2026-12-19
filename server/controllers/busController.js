import {
  getAllBusesService,
  searchBusService,
} from "../services/busService.js";

export const getAllBuses = async (req, res) => {
  try {
    const buses = await getAllBusesService();

    res.status(200).json({
      success: true,
      count: buses.length,
      data: buses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const searchBuses = async (req, res) => {
  try {
    const { routes } = req.body;

    if (!routes || routes.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Routes are required",
      });
    }

    const buses = await searchBusService(routes);

    res.status(200).json({
      success: true,
      count: buses.length,
      data: buses,
    });
  } catch (error) {
    console.error("Search Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};