const express = require("express");
const router = express.Router();
const Accessory = require("../models/Accessory");
const accessoryController = require("../controllers/accessoryController");

router.post("/add", accessoryController.addAccessory);
router.get("/all", accessoryController.getAllAccessories);
router.put("/assign/:id", accessoryController.assignExpert);


// ✅ GET USER RECORDS
router.get("/user/:contactNumber", async (req, res) => {
  try {
    const data = await Accessory.find({
      contactNumber: req.params.contactNumber
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching User Orders" });
  }
});


// ✅ UPDATE (EDIT)
router.put("/update/:id", async (req, res) => {
  try {
    const updated = await Accessory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error Updating Order" });
  }
});

module.exports = router;