import mongoose from "mongoose";
const customerSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true,
        trim: true
    },
    customerContactNumber: {
        type: String,
        required: true,
        match: [/^[0-9]{10}$/, "Invalid contact number"]
    },
    customerAddress: {
        type: String,
        required: true
    },
    doctorName: {
        type: String,
        default: ""
    },
    doctorAddress: {
        type: String,
        default: ""
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model("Customer", customerSchema);