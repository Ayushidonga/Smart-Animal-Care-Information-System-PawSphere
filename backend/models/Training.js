const mongoose = require("mongoose");

const trainingSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  ownerAddress: { type: String, required: true },
  petName: { type: String, required: true },
  petType: { type: String, required: true },
  petAge: { type: String, required: true },
  petGender: { type: String, required: true },
  trainingType: { type: String, required: true },
  trainingMode: { type: String, required: true },
  timeSlot: { type: String, required: true },
  trainingDuration: { type: String, required: true },
  specialInstruction: { type: String, required: true },
  contactNumber: { type: String, required: true },
  startDate: { type: String, required: true },

  assignedTrainer: { type: String, default: "" },

  status: {
    type: String,
    enum: ["Pending", "Approved"],
    default: "Pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Training", trainingSchema, "training");