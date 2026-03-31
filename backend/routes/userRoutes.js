const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/User");


// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    const {
      fullName,
      age,
      address,
      state,
      mobile,
      email,
      username,
      password,
      gender
    } = req.body;

    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res.status(400).json({
        message: "Username already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      age,
      address,
      state,
      mobile,
      email,
      username, // NORMAL save
      usernameLength: username.length,
      password: hashedPassword,
      passwordLength: password.length,
      gender
    });

    await newUser.save();

    res.status(201).json({
      message: "Registration Successfully !! Please Login Process..."
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ message: "Registration Error" });
  }
});


// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {

    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Username or Password"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Username or Password"
      });
    }

    res.status(200).json({
      message: "Login Successfully..!!",
      username: user.username
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ message: "Login Error" });
  }
});


// ================= GET ALL USERS (VERY IMPORTANT) =================
router.get("/", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    console.error("GET USERS ERROR:", error);
    res.status(500).json({ message: "Error fetching users" });
  }
});

router.get("/:username", async (req, res) => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);

  } catch (error) {
    console.error("GET USER ERROR:", error);
    res.status(500).json({ message: "Error fetching user" });
  }
});

router.put("/update-password/:username", async (req,res)=>{
  try{
    const { username } = req.params;
    const { password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.findOneAndUpdate(
      { username },
      { password: hashedPassword },
      { new:true }
    );

    if(!user){
      return res.status(404).json({message:"User not found"});
    }

    res.json({message:"Password Updated"});

  }catch(err){
    res.status(500).json({error:err.message});
  }
});



module.exports = router;