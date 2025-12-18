import express from "express";
import Invoice from "../models/Invoice.js";
import Medicine from "../models/Medicine.js";
const router = express.Router();

// GET LATEST INVOICE NUMBER
router.get("/latest", async (req, res) => {
  try {
    const last = await Invoice.findOne().sort({ createdAt: -1 });

    res.json({
      lastInvoice: last ? last.invoiceNumber : null
    });
  } catch (err) {
    res.status(500).json({ error: "Unable to fetch latest invoice" });
  }
});

// CREATE NEW INVOICE + Reduce Stock
router.post("/", async (req, res) => {
  try {
    const { invoiceNumber, customerName, items, totalAmount } = req.body;

    // FIRST: Reduce Stock
    for (const item of items) {
      const medicineName = item.medicine;
      const qtyToReduce = Number(item.qty);

      // Find medicine by name
      const med = await Medicine.findOne({ medicineName });

      if (!med) {
        return res.status(400).json({ error: `Medicine '${medicineName}' not found` });
      }

      // Check if stock available
      if (med.stock < qtyToReduce) {
        return res.status(400).json({
          error: `Not enough stock for ${medicineName}. Available: ${med.stock}`
        });
      }

      // Reduce stock
      med.stock -= qtyToReduce;
      await med.save();
    }

    // THEN: Save Invoice
    const newInvoice = new Invoice({
      invoiceNumber,
      customerName,
      items,
      totalAmount,
    });

    await newInvoice.save();

    res.json({ message: "Invoice saved & stock updated successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error saving invoice" });
  }
});

// OPTIONAL: GET ALL INVOICES (for ManageInvoice page)
router.get("/", async (req, res) => {
  try {
    const invoices = await Invoice.find().sort({ createdAt: -1 });
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ error: "Failed to load invoices" });
  }
});

// ------------------------------------------------------
// DELETE INVOICE
// ------------------------------------------------------
router.delete("/:id", async (req, res) => {
  try {
    const deletedInvoice = await Invoice.findByIdAndDelete(req.params.id);

    if (!deletedInvoice) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    res.json({ message: "Invoice deleted successfully" });

  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Failed to delete invoice" });
  }
});

// ------------------------------------------------------
// SALES REPORT - Get invoices between two dates
// ------------------------------------------------------
router.get("/sales-report", async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ error: "Start date and end date are required." });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    // Include the entire end date (23:59:59)
    end.setHours(23, 59, 59);

    const invoices = await Invoice.find({
      createdAt: { $gte: start, $lte: end }
    }).sort({ createdAt: 1 });

    res.json(invoices);

  } catch (err) {
    console.error("Sales report error:", err);
    res.status(500).json({ error: "Failed to fetch sales report" });
  }
});

export default router;