const Product6 = require("../models/Product6Model");


// ADD PRODUCT
exports.addProduct = async(req,res)=>{

try{

const product = new Product6({

productName:req.body.productName,
brand:req.body.brand,
productType:req.body.productType,
animalType:req.body.animalType,
price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,
manufactureDate:req.body.manufactureDate,
expiryDate:req.body.expiryDate,
description:req.body.description,
image:req.file.filename

})

await product.save();

res.json({message:"Medical Product Added Successfully"})

}catch(err){

console.log(err);
res.status(500).json({error:"Error adding product"})

}

}



// GET ALL PRODUCTS

exports.getAllProducts = async(req,res)=>{

try{

const products = await Product6.find();

res.json(products)

}catch(err){

console.log(err);
res.status(500).json({error:"Error fetching products"})

}

}



// DELETE PRODUCT

exports.deleteProduct = async(req,res)=>{

try{

await Product6.findByIdAndDelete(req.params.id);

res.json({message:"Product Deleted Successfully"})

}catch(err){

console.log(err);
res.status(500).json({error:"Error deleting product"})

}

}



// UPDATE PRODUCT

exports.updateProduct = async(req,res)=>{

try{

const updateData = {

productName:req.body.productName,
brand:req.body.brand,
productType:req.body.productType,
animalType:req.body.animalType,
price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,
manufactureDate:req.body.manufactureDate,
expiryDate:req.body.expiryDate,
description:req.body.description

}

if(req.file){
updateData.image = req.file.filename
}

await Product6.findByIdAndUpdate(req.params.id,updateData);

res.json({message:"Product Updated Successfully"})

}catch(err){

console.log(err);
res.status(500).json({error:"Error updating product"})

}

}