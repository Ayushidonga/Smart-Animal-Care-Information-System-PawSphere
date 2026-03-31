const express = require("express");
const router = express.Router();
const Veterinarian = require("../models/Veterinarian");


// ============================
// ADD APPOINTMENT  ✅ (MISSING THA)
// ============================
router.post("/add", async (req, res) => {
  try {

    const newAppointment = new Veterinarian({
      ...req.body,
      assignedDoctor: "",
      status: "Pending"
    });

    const saved = await newAppointment.save();
    res.status(201).json(saved);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ============================
// GET ALL
// ============================
router.get("/all", async (req, res) => {
  try {
    const data = await Veterinarian.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ============================
// ASSIGN DOCTOR + STATUS
// ============================
router.put("/assign/:id", async (req, res) => {
  try {

    const { assignedDoctor } = req.body;

    const statusValue =
      assignedDoctor && assignedDoctor !== ""
        ? "Approved"
        : "Pending";

    const updated = await Veterinarian.findByIdAndUpdate(
      req.params.id,
      {
        assignedDoctor,
        status: statusValue
      },
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get("/user/:contactNumber", async (req, res) => {
  try {
    const data = await Veterinarian.find({
      contactNumber: req.params.contactNumber
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.put("/update/:id", async (req, res) => {
  try {
    const updated = await Veterinarian.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;