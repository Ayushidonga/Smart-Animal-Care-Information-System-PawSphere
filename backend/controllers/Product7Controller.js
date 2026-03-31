const Product7 = require("../models/Product7Model")

// ADD PRODUCT
exports.addProduct = async(req,res)=>{

try{

const product = new Product7({

productName:req.body.productName,
brand:req.body.brand,
deviceType:req.body.deviceType,
animalType:req.body.animalType,
connectivity:req.body.connectivity,
powerSource:req.body.powerSource,
price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,
manufactureDate:req.body.manufactureDate,
warranty:req.body.warranty,
description:req.body.description,
image:req.file.filename

})

await product.save()

res.json({message:"Smart Device Product Added Successfully"})

}catch(err){

console.log(err)
res.status(500).json({error:"Server Error"})

}

}



// GET ALL PRODUCTS
exports.getAllProducts = async(req,res)=>{

try{

const products = await Product7.find()

res.json(products)

}catch(err){

console.log(err)
res.status(500).json({error:"Server Error"})

}

}



// UPDATE PRODUCT
exports.updateProduct = async(req,res)=>{

try{

const id = req.params.id

const updateData = {

productName:req.body.productName,
brand:req.body.brand,
deviceType:req.body.deviceType,
animalType:req.body.animalType,
connectivity:req.body.connectivity,
powerSource:req.body.powerSource,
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

await Product7.findByIdAndUpdate(id,updateData)

res.json({message:"Smart Device Product Updated Successfully"})

}catch(err){

console.log(err)
res.status(500).json({error:"Server Error"})

}

}



// DELETE PRODUCT
exports.deleteProduct = async(req,res)=>{

try{

const id = req.params.id

await Product7.findByIdAndDelete(id)

res.json({message:"Smart Device Product Deleted Successfully"})

}catch(err){

console.log(err)
res.status(500).json({error:"Server Error"})

}

}