const Product5 = require("../models/Product5Model");


// ADD PRODUCT

exports.addProduct = async(req,res)=>{

try{

const product = new Product5({

productName:req.body.productName,
brand:req.body.brand,
accessoryType:req.body.accessoryType,
price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,
manufactureDate:req.body.manufactureDate,
warranty:req.body.warranty,
description:req.body.description,
image:req.file.filename

})

await product.save();

res.json({message:"Accessories Product Added Successfully"})

}catch(err){

console.log(err)

}

}


// GET ALL PRODUCTS

exports.getAllProducts = async(req,res)=>{

try{

const products = await Product5.find();

res.json(products)

}catch(err){

console.log(err)

}

}


// DELETE PRODUCT

exports.deleteProduct = async(req,res)=>{

try{

await Product5.findByIdAndDelete(req.params.id)

res.json({message:"Product Deleted Successfully"})

}catch(err){

console.log(err)

}

}


// UPDATE PRODUCT

exports.updateProduct = async(req,res)=>{

try{

let updateData = {

productName:req.body.productName,
brand:req.body.brand,
accessoryType:req.body.accessoryType,
price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,
manufactureDate:req.body.manufactureDate,
warranty:req.body.warranty,
description:req.body.description

}

if(req.file){

updateData.image = req.file.filename

}

await Product5.findByIdAndUpdate(req.params.id,updateData)

res.json({message:"Product Updated Successfully"})

}catch(err){

console.log(err)

}

}