const Donation = require("../models/donation");

/* ADD DONATION */
exports.addDonation = async (req,res)=>{
  try{

    const data = new Donation(req.body);
    await data.save();

    res.status(200).json({msg:"Donation Saved Successfully"});

  }catch(err){
    res.status(500).json({msg:"Server Error"});
  }
};

/* GET ALL DONATIONS */
exports.getDonations = async (req,res)=>{
  try{

    const data = await Donation.find().sort({createdAt:-1});
    res.json(data);

  }catch(err){
    res.status(500).json({msg:"Error Fetching"});
  }
};