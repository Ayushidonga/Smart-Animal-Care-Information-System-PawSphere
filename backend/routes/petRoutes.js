const express = require("express");
const router = express.Router();
const Pet = require("../models/Pet");
const multer = require("multer");
const path = require("path");

// Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });


// ================= ADD PET =================
router.post("/add", upload.single("image"), async (req, res) => {
  try {
    const newPet = new Pet({
      name: req.body.name,
      category: req.body.category,
      age: req.body.age,
      price: req.body.price,
      description: req.body.description,
      image: req.file.filename
    });

    await newPet.save();
    res.json({ success: true });
  } catch (err) {
    res.json({ success: false });
  }
});


// ================= VIEW ALL =================
router.get("/all", async (req, res) => {
  const pets = await Pet.find();
  res.json(pets);
});


// ================= GET SINGLE =================
router.get("/:id", async (req, res) => {
  const pet = await Pet.findById(req.params.id);
  res.json(pet);
});


// ================= UPDATE =================
// UPDATE PET (WITH IMAGE CHANGE)
router.put("/update/:id", upload.single("image"), async (req, res) => {
  try {

    let updateData = {
      name: req.body.name,
      category: req.body.category,
      age: req.body.age,
      price: req.body.price,
      description: req.body.description
    };

    // If new image uploaded
    if (req.file) {
      updateData.image = req.file.filename;
    }

    await Pet.findByIdAndUpdate(req.params.id, updateData);

    res.json({ success: true });

  } catch (err) {
    res.json({ success: false });
  }
});


// ================= DELETE =================
router.delete("/delete/:id", async (req, res) => {
  await Pet.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

router.get("/:id", async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    res.json(pet);
  } catch (err) {
    res.status(500).json({ error: "Pet not found" });
  }
});

module.exports = router;