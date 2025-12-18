import mongoose from "mongoose";

const purchaseItemSchema = new mongoose.Schema({
  medicineName: { type: String, required: true },
  medicineBrand: { type: String },
  batchId: { type: String },
  expiryDate: { type: Date },
  qty: { type: Number, required: true },
  price: { type: Number, required: true },   // your schema price = MRP
  amount: { type: Number, required: true },
});

const purchaseSchema = new mongoose.Schema({
  supplierName: { type: String, required: true }, // Name only (easy to display)
  invoiceNumber: { type: String, required: true },
  purchaseDate: { type: Date, required: true },

  items: [purchaseItemSchema],

  grandTotal: { type: Number, required: true },
}, { timestamps: true });

export default mongoose.model("Purchase", purchaseSchema);
