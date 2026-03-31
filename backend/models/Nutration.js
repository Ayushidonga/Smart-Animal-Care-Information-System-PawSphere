const mongoose = require("mongoose");

const nutrationSchema = new mongoose.Schema(
  {
    ownerName: { type: String, required: true },
    ownerAddress: { type: String, required: true },
    petType: { type: String, required: true },
    petAge: { type: String, required: true },
    petName: { type: String, required: true },
    contactNumber: { type: String, required: true },
    petGender: { type: String, required: true },
    petWeight: { type: String, required: true },
    currentDietType: { type: String, required: true },
    nutritionGoal: { type: String, required: true },
    healthCondition: { type: String, required: true },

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

module.exports = mongoose.model("Nutration", nutrationSchema);