import express from "express";
import Medicine from "../models/Medicine.js";

const router = express.Router();

// ✅ Add a new medicine
router.post("/add", async (req, res) => {
  try {
    const { medicineName, medicineBrand, batchId, price, stock, expiryDate, supplierName } = req.body;

    if (!medicineName || !medicineBrand || !batchId || !price || !stock || !expiryDate || !supplierName) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Validate expiry date (must be a future date)
    const today = new Date();
    const expDate = new Date(expiryDate);
    if (expDate <= today) {
      return res.status(400).json({ message: "Expiry date must be after today" });
    }

    // ✅ Check if batchId already exists
    const existingBatch = await Medicine.findOne({ batchId });
    if (existingBatch) {
      return res.status(400).json({ message: "❌ Batch ID must be unique. This ID already exists." });
    }

    const newMedicine = new Medicine({
      medicineName,
      medicineBrand,
      batchId,
      price,
      stock,
      expiryDate,
      supplierName,
    });

    await newMedicine.save();
    res.status(201).json({ message: "Medicine added successfully", medicine: newMedicine });
  } catch (error) {
    console.error("Error adding medicine:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Fetch all medicines
router.get("/", async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Update a medicine
router.put("/:id", async (req, res) => {
  try {
    const updatedMedicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedMedicine) {
      return res.status(404).json({ message: "No medicine found" });
    }

    res.status(200).json({ message: "Medicine updated successfully", updatedMedicine });
  } catch (error) {
    console.error("Error updating medicine:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Delete a medicine
router.delete("/:id", async (req, res) => {
  try {
    const deletedMedicine = await Medicine.findByIdAndDelete(req.params.id);

    if (!deletedMedicine) {
      return res.status(404).json({ message: "No medicine found" });
    }

    res.status(200).json({ message: "Medicine deleted successfully" });
  } catch (error) {
    console.error("Error deleting medicine:", error);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
