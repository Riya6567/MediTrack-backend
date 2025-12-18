import express from "express";
import Supplier from "../models/Supplier.js";

const router = express.Router();

/* ============================================================
   ⭐ ADD NEW SUPPLIER
============================================================ */
router.post("/", async (req, res) => {
  try {
    const { supplierName, supplierEmail, supplierContactNumber, supplierAddress } = req.body;

    // Validation
    if (!supplierName || !supplierEmail || !supplierContactNumber || !supplierAddress) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(supplierEmail)) {
      return res.status(400).json({ success: false, message: "Invalid email format." });
    }

    // Contact number validation
    const contactRegex = /^[0-9]{10}$/;
    if (!contactRegex.test(supplierContactNumber)) {
      return res.status(400).json({ success: false, message: "Contact number must be 10 digits." });
    }

    // Check if supplier already exists
    const existingSupplier = await Supplier.findOne({
      $or: [
        { supplierEmail },
        { supplierContactNumber }
      ]
    });

    if (existingSupplier) {
      return res.status(400).json({ success: false, message: "Supplier already exists." });
    }

    // Create new supplier
    const newSupplier = new Supplier({
      supplierName,
      supplierEmail,
      supplierContactNumber,
      supplierAddress,
    });

    await newSupplier.save();

    res.status(201).json({
      success: true,
      message: "Supplier added successfully!",
      data: newSupplier,
    });

  } catch (error) {
    console.error("Error adding supplier:", error);
    res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
});

/* ============================================================
   ⭐ GET ALL SUPPLIERS  (for dropdown list)
============================================================ */
router.get("/", async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: suppliers });
  } catch (error) {
    console.error("Error fetching suppliers:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
});


/* ============================================================
   ⭐ SEARCH SUPPLIER (by name or email or contact)
============================================================ */
router.get("/search", async (req, res) => {
  try {
    const { query } = req.query;

    const suppliers = await Supplier.find({
      $or: [
        { supplierName: { $regex: query, $options: "i" } },
        { supplierEmail: { $regex: query, $options: "i" } },
        { supplierContactNumber: { $regex: query, $options: "i" } },
      ]
    });

    res.status(200).json({ success: true, data: suppliers });

  } catch (error) {
    console.error("Error searching suppliers:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
});


/* ============================================================
   ⭐ GET SUPPLIER DETAILS BY NAME → Auto-Fill in Purchase Form
============================================================ */
router.get("/details/:name", async (req, res) => {
  try {
    const supplier = await Supplier.findOne({ supplierName: req.params.name });

    if (!supplier) {
      return res.status(404).json({ success: false, message: "Supplier not found." });
    }

    res.status(200).json({
      success: true,
      data: {
        email: supplier.supplierEmail,
        contact: supplier.supplierContactNumber,
        address: supplier.supplierAddress,
      }
    });

  } catch (error) {
    console.error("Error fetching supplier info:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
});


/* ============================================================
   ⭐ UPDATE SUPPLIER
============================================================ */
router.put("/:id", async (req, res) => {
  try {
    const { supplierName, supplierEmail, supplierContactNumber, supplierAddress } = req.body;

    if (!supplierName || !supplierEmail || !supplierContactNumber || !supplierAddress) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(supplierEmail)) {
      return res.status(400).json({ success: false, message: "Invalid email format." });
    }

    const contactRegex = /^[0-9]{10}$/;
    if (!contactRegex.test(supplierContactNumber)) {
      return res.status(400).json({ success: false, message: "Contact number must be 10 digits." });
    }

    const updatedSupplier = await Supplier.findByIdAndUpdate(
      req.params.id,
      { supplierName, supplierEmail, supplierContactNumber, supplierAddress },
      { new: true }
    );

    if (!updatedSupplier) {
      return res.status(404).json({ success: false, message: "Supplier not found." });
    }

    res.status(200).json({
      success: true,
      message: "Supplier updated successfully!",
      data: updatedSupplier,
    });

  } catch (error) {
    console.error("Error updating supplier:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
});

/* ============================================================
   ⭐ DELETE SUPPLIER
============================================================ */
router.delete("/:id", async (req, res) => {
  try {
    const deletedSupplier = await Supplier.findByIdAndDelete(req.params.id);

    if (!deletedSupplier) {
      return res.status(404).json({ success: false, message: "Supplier not found." });
    }

    res.status(200).json({ success: true, message: "Supplier deleted successfully." });

  } catch (error) {
    console.error("Error deleting supplier:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
});

export default router;
