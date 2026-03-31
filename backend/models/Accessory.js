const mongoose = require("mongoose");

const accessorySchema = new mongoose.Schema(
  {
    ownerName: { type: String, required: true },
    deliveryAddress: { type: String, required: true },
    petType: { type: String, required: true },
    petSize: { type: String, required: true },
    contactNumber: { type: String, required: true },
    accessoryCategory: { type: String, required: true },
    quantity: { type: String, required: true },
    specialInstructions: { type: String, required: true },

    assignedExpert: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      default: "Pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Accessory", accessorySchema);