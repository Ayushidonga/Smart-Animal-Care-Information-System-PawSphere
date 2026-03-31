const express = require("express");
const router = express.Router();
const Adoption = require("../models/Adoption");

const {
createAdoption,
getAllAdoptions,
updateStatus
} = require("../controllers/adoptionController");


router.post("/create",createAdoption);

router.get("/all",getAllAdoptions);

router.put("/status/:id",updateStatus);


// ✅ USER RECORDS BY MOBILE
router.get("/user/:mobile", async (req,res)=>{
try{

const data = await Adoption.find({
mobile: req.params.mobile
}).sort({createdAt:-1});

res.json(data);

}catch(error){
res.status(500).json({message:"Error Fetching Records"});
}
});


// ✅ UPDATE (EDIT)
router.put("/update/:id", async (req,res)=>{
try{

const updated = await Adoption.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(updated);

}catch(error){
res.status(500).json({message:"Error Updating Record"});
}
});
router.put("/payment/:id", async(req,res)=>{

try{

await Adoption.findByIdAndUpdate(
req.params.id,
{ paymentStatus:"Paid" }
);

res.json({message:"Payment Done"});

}catch(error){
res.status(500).json(error);
}

});

module.exports = router;