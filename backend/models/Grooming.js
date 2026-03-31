const mongoose = require("mongoose");

const groomingSchema = new mongoose.Schema(
  {
    ownerName: String,
    ownerAddress: String,
    petName: String,
    petType: String,
    petAge: String,
    petGender: String,
    serviceType: String,
    timeSlot: String,
    specialInstruction: String,
    contactNumber: String,
    appointmentDate: String,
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

module.exports = mongoose.model("Grooming", groomingSchema);