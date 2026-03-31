const Order = require("../models/orderModel");


/* ADD ORDER */

exports.addOrder = async(req,res)=>{

try{

const order = new Order(req.body);

await order.save();

res.status(201).json(order);

}catch(error){
console.log(error);
res.status(500).json({message:"Server Error"});
}

};



/* GET ALL ORDERS (ADMIN) */

exports.getAllOrders = async(req,res)=>{

try{

const orders = await Order.find().sort({createdAt:-1});

res.json(orders);

}catch(error){
console.log(error);
res.status(500).json({message:"Server Error"});
}

};



/* GET USER ORDERS */

exports.getUserOrders = async(req,res)=>{

try{

const orders = await Order.find({
mobile:req.params.mobile
}).sort({createdAt:-1});

res.json(orders);

}catch(error){
console.log(error);
res.status(500).json({message:"Server Error"});
}

};



/* UPDATE ORDER */

exports.updateOrder = async(req,res)=>{

try{

const order = await Order.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(order);

}catch(error){
console.log(error);
res.status(500).json({message:"Server Error"});
}

};



/* DELETE ORDER */

exports.deleteOrder = async(req,res)=>{

try{

await Order.findByIdAndDelete(req.params.id);

res.json({message:"Order Deleted"});

}catch(error){
console.log(error);
res.status(500).json({message:"Server Error"});
}

};



/* ⭐ UPDATE DELIVERY PERSON + STATUS (ADMIN) */

exports.updateOrderStatus = async(req,res)=>{

try{

const order = await Order.findByIdAndUpdate(

req.params.id,

{
deliveryPerson:req.body.deliveryPerson,
status:req.body.status
},

{new:true}

);

res.json(order);

}catch(error){
console.log(error);
res.status(500).json({message:"Server Error"});
}

};

exports.checkMobileOrders = async(req,res)=>{

try{

const {mobile,email} = req.params;

const orders = await Order.find({
mobile:mobile,
email:email
});

if(orders.length>0){
res.json({exists:true});
}else{
res.json({exists:false});
}

}catch(error){
res.status(500).json({message:"Server Error"});
}

};
