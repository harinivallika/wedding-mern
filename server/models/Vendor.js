const mongoose = require("mongoose");

const vendorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Venues", "Photographers", "Catering", "Decorators", "Makeup Artists"],
    },
    price: { type: Number, required: true, min: 0 },
    location: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    images: [{ type: String }],
    availability: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vendor", vendorSchema);

