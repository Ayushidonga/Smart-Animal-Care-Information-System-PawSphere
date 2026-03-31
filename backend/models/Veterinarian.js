const mongoose = require("mongoose");

const veterinarianSchema = new mongoose.Schema(
  {
    ownerName: String,
    ownerAddress: String,
    petName: String,
    petType: String,
    petAge: String,
    problemDescription: String,
    contactNumber: String,
    appointmentDate: String,

    assignedDoctor: {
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

module.exports = mongoose.model("Veterinarian", veterinarianSchema);