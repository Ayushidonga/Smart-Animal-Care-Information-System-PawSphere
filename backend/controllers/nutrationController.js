const Nutration = require("../models/Nutration");

// ADD
exports.addNutration = async (req, res) => {
  try {
    const newRecord = new Nutration(req.body);
    await newRecord.save();
    res.status(201).json(newRecord);
  } catch (error) {
    res.status(500).json({ message: "Error Saving Data" });
  }
};

// GET ALL
exports.getAllNutration = async (req, res) => {
  try {
    const data = await Nutration.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching Data" });
  }
};

// ASSIGN EXPERT + AUTO APPROVE
exports.assignExpert = async (req, res) => {
  try {
    const updated = await Nutration.findByIdAndUpdate(
      req.params.id,
      {
        assignedExpert: req.body.assignedExpert,
        status: "Approved"
      },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Update Failed" });
  }
};