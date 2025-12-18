import mongoose from "mongoose";

const supplierSchema = new mongoose.Schema({
    supplierName: {
        type: String,
        required: true,
        trim: true
    },
    supplierEmail: {
        type: String,
        required: true,
    },
    supplierContactNumber: {
        type: String,
        required: true,
        match: [/^[0-9]{10}$/, "Invalid contact number"]
    },
    supplierAddress: {
        type: String,
        default: ""
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model("Supplier", supplierSchema);
