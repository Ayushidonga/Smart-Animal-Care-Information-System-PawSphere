const express = require("express");
const router = express.Router();
const emergencyController = require("../controllers/emergencyController");
const Emergency = require("../models/Emergency");

router.post("/add", emergencyController.addEmergency);
router.get("/all", emergencyController.getAllEmergency);
router.put("/assign/:id", emergencyController.assignExpert);



// ✅ GET USER RECORDS
router.get("/user/:contactNumber", async (req, res) => {
  try {
    const data = await Emergency.find({
      contactNumber: req.params.contactNumber
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching User Records" });
  }
});



// ✅ UPDATE (Edit)
router.put("/update/:id", async (req, res) => {
  try {
    const updated = await Emergency.findByIdAndUpdate(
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