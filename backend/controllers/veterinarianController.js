import Veterinarian from "../models/Veterinarian.js";

export const createAppointment = async (req, res) => {
  try {
    const newAppointment = new Veterinarian(req.body);
    await newAppointment.save();
    res.status(201).json({ message: "Appointment Saved Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllAppointments = async (req, res) => {
  try {
    const data = await Veterinarian.find().sort({ createdAt: -1 });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};