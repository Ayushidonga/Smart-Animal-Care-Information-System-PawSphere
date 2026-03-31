const Product2 = require("../models/product2Model");


// ADD PRODUCT
exports.addProduct = async(req,res)=>{

try{

const product = new Product2({

productName:req.body.productName,
brand:req.body.brand,
productType:req.body.productType,

price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,

manufactureDate:req.body.manufactureDate,
expiryDate:req.body.expiryDate,

description:req.body.description,
image:req.file.filename

})

await product.save()

res.json({message:"Grooming Product Added Successfully"})

}catch(err){

res.status(500).json(err)

}

}



// GET ALL PRODUCTS
exports.getProducts = async(req,res)=>{

try{

const products = await Product2.find()

res.json(products)

}catch(err){

res.status(500).json(err)

}

}



// DELETE PRODUCT
exports.deleteProduct = async(req,res)=>{

try{

await Product2.findByIdAndDelete(req.params.id)

res.json({message:"Product Deleted Successfully"})

}catch(err){

res.status(500).json(err)

}

}



// UPDATE PRODUCT
exports.updateProduct = async(req,res)=>{

try{

const updateData={

productName:req.body.productName,
brand:req.body.brand,
productType:req.body.productType,

price:req.body.price,
stock:req.body.stock,
weight:req.body.weight,
quality:req.body.quality,

manufactureDate:req.body.manufactureDate,
expiryDate:req.body.expiryDate,

description:req.body.description

}

if(req.file){
updateData.image=req.file.filename
}

await Product2.findByIdAndUpdate(req.params.id,updateData)

res.json({message:"Product Updated Successfully"})

}catch(err){

res.status(500).json(err)

}

}