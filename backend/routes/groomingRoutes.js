const express = require("express");
const router = express.Router();
const groomingController = require("../controllers/groomingController");
const Grooming = require("../models/Grooming"); // ✅ VERY IMPORTANT

router.post("/add", groomingController.addGrooming);
router.get("/all", groomingController.getAllGrooming);
router.put("/assign/:id", groomingController.assignExpert);

// ✅ GET USER RECORDS
router.get("/user/:contactNumber", async (req, res) => {
  try {
    const data = await Grooming.find({
      contactNumber: req.params.contactNumber
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching Records" });
  }
});

// ✅ UPDATE
router.put("/update/:id", async (req, res) => {
  try {
    const updated = await Grooming.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error Updating Record" });
  }
});

module.exports = router;