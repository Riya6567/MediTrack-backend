import express from "express";
import Customer from "../models/Customer.js";

const router = express.Router();

// ✅ POST: Add Customer
router.post("/add", async (req, res) => {
    try {
        const { customerName, customerContactNumber, customerAddress, doctorName, doctorAddress } = req.body;

        if (!customerName || !customerContactNumber || !customerAddress) {
            return res.status(400).json({ message: "Name, contact number, and address are required." });
        }

        const newCustomer = new Customer({
            customerName,
            customerContactNumber: customerContactNumber.toString(),
            customerAddress,
            doctorName,
            doctorAddress
        });

        await newCustomer.save();
        res.status(201).json({ message: "Customer added successfully!" });
    } catch (error) {
        console.error("Error adding customer:", error);
        res.status(500).json({ message: "Server error" });
    }
});

// ✅ GET: Fetch all customers
router.get("/", async (req, res) => {
    try {
        const customers = await Customer.find().sort({ createdAt: -1 });
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch customers" });
    }
});

// ✅ PUT: Update a customer
router.put("/:id", async (req, res) => {
    try {
        const { customerName, customerContactNumber, customerAddress, doctorName, doctorAddress } = req.body;

        const updatedCustomer = await Customer.findByIdAndUpdate(
            req.params.id,
            { customerName, customerContactNumber, customerAddress, doctorName, doctorAddress },
            { new: true } // return updated document
        );

        if (!updatedCustomer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.json({ message: "Customer updated successfully", updatedCustomer });
    } catch (error) {
        console.error("Error updating customer:", error);
        res.status(500).json({ message: "Failed to update customer" });
    }
});

// ✅ DELETE: Remove a customer
router.delete("/:id", async (req, res) => {
    try {
        const deletedCustomer = await Customer.findByIdAndDelete(req.params.id);

        if (!deletedCustomer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.json({ message: "Customer deleted successfully" });
    } catch (error) {
        console.error("Error deleting customer:", error);
        res.status(500).json({ message: "Failed to delete customer" });
    }
});

export default router;
