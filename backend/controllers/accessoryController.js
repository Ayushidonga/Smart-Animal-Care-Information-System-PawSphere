const Accessory = require("../models/Accessory");

// ADD ORDER
exports.addAccessory = async (req, res) => {
  try {
    const newOrder = new Accessory(req.body);
    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: "Error Saving Order" });
  }
};

// GET ALL
exports.getAllAccessories = async (req, res) => {
  try {
    const data = await Accessory.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching Orders" });
  }
};

// ASSIGN EXPERT (Auto Approve)
exports.assignExpert = async (req, res) => {
  try {
    const updated = await Accessory.findByIdAndUpdate(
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
// ===============================
// GET USER ACCESSORIES
// ===============================
exports.getUserAccessories = async (req, res) => {
  try {
    const data = await Accessory.find({
      contactNumber: req.params.contactNumber
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching User Orders" });
  }
};

// ===============================
// UPDATE ACCESSORY ORDER
// ===============================
exports.updateAccessory = async (req, res) => {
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
};
