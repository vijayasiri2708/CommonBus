import express from "express";
import {
  getAllBuses,
  searchBuses,
} from "../controllers/busController.js";

const router = express.Router();

router.get("/", getAllBuses);

router.post("/search", searchBuses);

export default router;