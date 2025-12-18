import express from "express";
import Medicine from "../models/Medicine.js";

const router = express.Router();

// GET ALL STOCKS
router.get("/", async (req, res) => {
  try {
    const stocks = await Medicine.find();
    res.json(stocks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching stock data", error });
  }
});

export default router;
