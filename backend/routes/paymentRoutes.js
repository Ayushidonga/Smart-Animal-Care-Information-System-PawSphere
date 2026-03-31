const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");


/* SAVE PAYMENT */

router.post("/save", async(req,res)=>{

try{

const payment = new Payment(req.body);

await payment.save();

res.json({success:true});

}catch(err){

res.json({success:false});

}

});


/* GET ALL PAYMENTS (ADMIN) */

router.get("/all", async(req,res)=>{

const data = await Payment.find().sort({createdAt:-1});

res.json(data);

});


module.exports = router;