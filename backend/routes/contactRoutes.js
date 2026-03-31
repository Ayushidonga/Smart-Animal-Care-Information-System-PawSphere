const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// GET ALL CONTACT MESSAGES (Admin)
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.post("/", async (req, res) => {
  try {

    console.log("Incoming Data:", req.body); // 🔥 ADD THIS

    const newContact = new Contact(req.body);
    await newContact.save();

    res.status(201).json({ message: "Message Saved Successfully" });

  } catch (error) {
    console.log(error); // 🔥 ADD THIS
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;