import express from "express";
import {
  addBus,
  getAllBuses,
  updateBus,
  deleteBus,
  getAllUsers,
  deleteUser,
} from "../controllers/adminController.js";

const router = express.Router();
router.delete("/users/:id", deleteUser);
router.get("/users", getAllUsers);
router.post("/add-bus", addBus);
router.get("/buses", getAllBuses);
router.put("/buses/:id", updateBus);
router.delete("/buses/:id", deleteBus);

export default router;