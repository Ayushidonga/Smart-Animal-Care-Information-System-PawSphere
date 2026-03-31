const mongoose = require("mongoose");

const emergencySchema = new mongoose.Schema(
  {
    ownerName: { type: String, required: true },
    emergencyLocation: { type: String, required: true },
    petType: { type: String, required: true },
    petCondition: { type: String, required: true },
    petName: { type: String, required: true },
    contactNumber: { type: String, required: true },
    emergencyDate: { type: String, required: true },
    emergencyTime: { type: String, required: true },
    emergencyDescription: { type: String, required: true },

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

module.exports = mongoose.model("Emergency", emergencySchema);