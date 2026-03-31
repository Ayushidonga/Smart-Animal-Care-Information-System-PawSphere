const express = require("express");
const router = express.Router();
const nutrationController = require("../controllers/nutrationController");
const Nutration = require("../models/Nutration");

router.post("/add", nutrationController.addNutration);
router.get("/all", nutrationController.getAllNutration);
router.put("/assign/:id", nutrationController.assignExpert);

// ✅ GET USER RECORDS
router.get("/user/:contactNumber", async (req, res) => {
  try {
    const data = await Nutration.find({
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
    const updated = await Nutration.findByIdAndUpdate(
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