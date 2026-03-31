const ProdPayment = require("../models/prodPaymentModel");

exports.savePayment = async(req,res)=>{

try{

const payment = new ProdPayment({

productId:req.body.productId,
productName:req.body.productName,
productImage:req.body.productImage,

name:req.body.name,
mobile:req.body.mobile,
email:req.body.email,
city:req.body.city,
state:req.body.state,
pincode:req.body.pincode,
address:req.body.address,

quantity:req.body.quantity,
totalPrice:req.body.totalPrice,

paymentMethod:req.body.paymentMethod

});

await payment.save();

res.json(payment);

}catch(error){
console.log(error);
res.status(500).json({message:"Payment save failed"});
}

};


exports.getAllPayments = async(req,res)=>{

try{

const payments = await ProdPayment.find().sort({createdAt:-1});

res.json(payments);

}catch(error){
console.log(error);
}

};