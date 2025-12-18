import express from "express";
import Purchase from "../models/Purchase.js";

const router = express.Router();

// CREATE Purchase
router.post("/", async (req, res) => {
  try {
    const purchase = new Purchase(req.body);
    await purchase.save();
    res.json({ message: "Purchase Saved Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET All Purchases
router.get("/", async (req, res) => {
  try {
    const purchases = await Purchase.find();
    res.json(purchases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET Purchases by Date Range for Report
router.get("/purchase-report", async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ error: "Start date and end date are required" });
    }

    // Convert to JS Dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Include the whole end day
    end.setHours(23, 59, 59, 999);

    const purchases = await Purchase.find({
      purchaseDate: { $gte: start, $lte: end }
    }).sort({ purchaseDate: -1 });

    res.json(purchases);
  } catch (err) {
    console.error("Error fetching purchase report:", err);
    res.status(500).json({ error: err.message });
  }
});


// ✅ GET Single Purchase (for Editing)
router.get("/:id", async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id);
    res.json(purchase);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// ✅ DELETE Purchase
router.delete("/:id", async (req, res) => {
  try {
    await Purchase.findByIdAndDelete(req.params.id);
    res.json({ message: "Purchase Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
export default router;