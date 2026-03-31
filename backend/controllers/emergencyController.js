const Emergency = require("../models/Emergency");

// ADD REQUEST
exports.addEmergency = async (req, res) => {
  try {
    const newRequest = new Emergency(req.body);
    await newRequest.save();
    res.status(201).json(newRequest);
  } catch (error) {
    res.status(500).json({ message: "Error Saving Emergency Request" });
  }
};

// GET ALL
exports.getAllEmergency = async (req, res) => {
  try {
    const data = await Emergency.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching Data" });
  }
};

// ASSIGN EXPERT (Auto Approve)
exports.assignExpert = async (req, res) => {
  try {
    const updated = await Emergency.findByIdAndUpdate(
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

// GET USER RECORD (Only Latest First)
exports.getUserEmergency = async (req, res) => {
  try {
    const data = await Emergency.find({
      contactNumber: req.params.contactNumber
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching User Records" });
  }
};


// UPDATE (Edit Before Approved)
exports.updateEmergency = async (req, res) => {
  try {
    const updated = await Emergency.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Update Failed" });
  }
};
