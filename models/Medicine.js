import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  medicineName: {
    type: String,
    required: true,
  },
  medicineBrand: {
    type: String,
    required: true,
  },
  batchId: {
    type: String,
    required: true,
    unique: true,
  },
  price: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  expiryDate: {
    type: Date,
    required: true,
  },
  supplierName: {
    type: String,
    required: true,
  },
}, { timestamps: true });

export default mongoose.model("Medicine", medicineSchema);
