const express = require("express");
const router = express.Router();
const trainingController = require("../controllers/trainingController");
const Training = require("../models/Training"); // ✅ VERY IMPORTANT

// ===============================
// ADD TRAINING
// ===============================
router.post("/add", trainingController.addTraining);

// ===============================
// GET ALL TRAINING
// ===============================
router.get("/all", trainingController.getAllTraining);

// ===============================
// ASSIGN TRAINER
// ===============================
router.put("/assign/:id", trainingController.assignTrainer);

// ===============================
// GET USER TRAINING BY CONTACT
// ===============================
router.get("/user/:contactNumber", async (req, res) => {
  try {
    const number = req.params.contactNumber.trim();

    const data = await Training.find({
      contactNumber: number
    }).sort({ createdAt: -1 });

    res.json(data);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error Fetching Records" });
  }
});

// ===============================
// UPDATE TRAINING
// ===============================
router.put("/update/:id", async (req, res) => {
  try {
    const updated = await Training.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: "Error Updating Record" });
  }
});

module.exports = router;