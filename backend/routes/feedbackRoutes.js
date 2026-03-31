const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");


/* CREATE FEEDBACK */

router.post("/create", async (req,res)=>{

  try{

    const feedback = new Feedback({
      rating:req.body.rating,
      review:req.body.review
    });

    const saved = await feedback.save();

    res.json(saved);

  }catch(error){
    console.log(error);
    res.status(500).json({message:"Server Error"});
  }

});


/* GET ALL FEEDBACK */

router.get("/all", async (req,res)=>{

  try{

    const data = await Feedback.find().sort({createdAt:-1});

    res.json(data);

  }catch(error){
    console.log(error);
    res.status(500).json({message:"Server Error"});
  }

});


module.exports = router;