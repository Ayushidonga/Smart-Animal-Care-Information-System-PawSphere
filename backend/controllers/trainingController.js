const Training = require("../models/Training");

// ===============================
// ADD TRAINING
// ===============================
exports.addTraining = async (req, res) => {
  try {
    const training = new Training(req.body);
    const savedData = await training.save();
    res.status(201).json(savedData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ===============================
// GET ALL TRAINING (Admin)
// ===============================
exports.getAllTraining = async (req, res) => {
  try {
    const data = await Training.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ===============================
// ASSIGN TRAINER + AUTO STATUS
// ===============================
exports.assignTrainer = async (req, res) => {
  try {
    const { assignedTrainer } = req.body;

    const updatedTraining = await Training.findByIdAndUpdate(
      req.params.id,
      {
        assignedTrainer,
        status: assignedTrainer ? "Approved" : "Pending"
      },
      { new: true }
    );

    res.json(updatedTraining);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};