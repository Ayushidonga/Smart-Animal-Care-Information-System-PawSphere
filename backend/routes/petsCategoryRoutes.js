const express = require("express");
const router = express.Router();
const PetsCategory = require("../models/PetsCategory");

// TEST ROUTE (IMPORTANT FOR DEBUG)
router.get("/check", (req, res) => {
  res.send("Category Route Working");
});

// ADD CATEGORY
router.post("/add", async (req, res) => {
  try {
    const newCategory = new PetsCategory(req.body);
    await newCategory.save();
    res.status(200).json({ message: "Category Added Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ALL
router.get("/all", async (req, res) => {
  try {
    const categories = await PetsCategory.find();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE
router.put("/update/:id", async (req, res) => {
  try {
    await PetsCategory.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).json({ message: "Updated Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/delete/:id", async (req, res) => {
  try {
    await PetsCategory.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;