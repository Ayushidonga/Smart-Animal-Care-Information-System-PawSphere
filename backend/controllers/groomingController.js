const Grooming = require("../models/Grooming");


// =============================
// ADD GROOMING BOOKING
// =============================
exports.addGrooming = async (req, res) => {
  try {
    const grooming = new Grooming(req.body);
    const savedData = await grooming.save();
    res.status(201).json(savedData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// =============================
// GET ALL GROOMING BOOKINGS
// =============================
exports.getAllGrooming = async (req, res) => {
  try {
    const data = await Grooming.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// =============================
// ASSIGN EXPERT + AUTO STATUS
// =============================
exports.assignExpert = async (req, res) => {
  try {
    const { assignedExpert } = req.body;

    const updated = await Grooming.findByIdAndUpdate(
      req.params.id,
      {
        assignedExpert,
        status: assignedExpert ? "Approved" : "Pending"
      },
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateGrooming = async (req, res) => {
  try {
    const updated = await Grooming.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};