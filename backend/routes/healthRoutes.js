const express = require("express");
const router = express.Router();
const controller = require("../controllers/healthController");
const Health = require("../models/Health");

// ADD
router.post("/add", controller.addHealth);

// GET ALL (Admin)
router.get("/all", controller.getAllHealth);

// ASSIGN EXPERT (Admin)
router.put("/assign/:id", controller.assignExpert);

router.get("/user/:contactNumber", async (req, res) => {
  try {
    const data = await Health.find({
      contactNumber: req.params.contactNumber
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching Records" });
  }
});

router.put("/update/:id", async (req, res) => {
  try {
    const updated = await Health.findByIdAndUpdate(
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