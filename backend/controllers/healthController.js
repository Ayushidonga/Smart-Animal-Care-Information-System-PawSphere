const Health = require("../models/Health");

// ADD
exports.addHealth = async (req, res) => {
  try {
    const newData = new Health(req.body);
    await newData.save();
    res.status(201).json(newData);
  } catch (error) {
    res.status(500).json({ message: "Error saving data" });
  }
};

// GET ALL
exports.getAllHealth = async (req, res) => {
  try {
    const data = await Health.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data" });
  }
};

// ASSIGN EXPERT
exports.assignExpert = async (req, res) => {
  try {
    const { assignedExpert } = req.body;

    const updated = await Health.findByIdAndUpdate(
      req.params.id,
      {
        assignedExpert,
        status: assignedExpert ? "Approved" : "Pending"
      },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating expert" });
  }
};