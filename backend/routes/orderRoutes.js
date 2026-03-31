const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
const Order = require("../models/orderModel");

router.post("/add",orderController.addOrder);

router.get("/all",orderController.getAllOrders);

router.get("/user/:mobile",orderController.getUserOrders);

router.put("/update/:id",orderController.updateOrder);

router.delete("/delete/:id",orderController.deleteOrder);

router.put("/status/:id",orderController.updateOrderStatus);

router.get("/checkmobile/:mobile/:email",orderController.checkMobileOrders);


/* GET SINGLE ORDER */

router.get("/:id", async (req,res)=>{

try{

const order = await Order.findById(req.params.id);

res.json(order);

}catch(err){

res.status(500).json({message:"Order fetch error"});

}

});

module.exports = router;