const ProdRatRev = require("../models/ProdRatRev");


// ADD REVIEW

exports.addReview = async(req,res)=>{

try{

const review = new ProdRatRev({

rating:req.body.rating,
review:req.body.review,
date:req.body.date

});

const saved = await review.save();

res.json(saved);

}
catch(error){

res.status(500).json(error);

}

};



// GET ALL REVIEWS

exports.getReviews = async(req,res)=>{

try{

const data = await ProdRatRev.find().sort({createdAt:-1});

res.json(data);

}
catch(error){

res.status(500).json(error);

}

};




// DELETE REVIEW

exports.deleteReview = async(req,res)=>{

try{

await ProdRatRev.findByIdAndDelete(req.params.id);

res.json({message:"Review Deleted"});

}
catch(error){

res.status(500).json(error);

}

};