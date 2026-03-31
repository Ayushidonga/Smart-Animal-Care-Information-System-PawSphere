const Product4 = require("../models/Product4Model");


// ADD PRODUCT
exports.addProduct = async(req,res)=>{

try{

const product = new Product4({

productName:req.body.productName,
brand:req.body.brand,
deviceType:req.body.deviceType,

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

res.json({message:"Health Monitoring Product Added Successfully"})

}catch(err){
res.status(500).json(err)
}

}


// GET ALL PRODUCTS
exports.getProducts = async(req,res)=>{

try{

const products = await Product4.find()

res.json(products)

}catch(err){
res.status(500).json(err)
}

}


// DELETE PRODUCT
exports.deleteProduct = async(req,res)=>{

try{

await Product4.findByIdAndDelete(req.params.id)

res.json({message:"Product Deleted Successfully"})

}catch(err){
res.status(500).json(err)
}

}


// UPDATE PRODUCT
exports.updateProduct = async(req,res)=>{

try{

const updateData = {

productName:req.body.productName,
brand:req.body.brand,
deviceType:req.body.deviceType,

price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,

manufactureDate:req.body.manufactureDate,
warranty:req.body.warranty,

description:req.body.description

}

if(req.file){
updateData.image=req.file.filename
}

await Product4.findByIdAndUpdate(req.params.id,updateData)

res.json({message:"Product Updated Successfully"})

}catch(err){
res.status(500).json(err)
}

}