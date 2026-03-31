const Product3 = require("../models/Product3Model");


// ADD PRODUCT
exports.addProduct = async(req,res)=>{

try{

const product = new Product3({

productName:req.body.productName,
brand:req.body.brand,
toolType:req.body.toolType,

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

res.json({message:"Training Tool Added Successfully"})

}catch(err){
res.status(500).json(err)
}

}



// GET ALL PRODUCTS
exports.getProducts = async(req,res)=>{

try{

const products = await Product3.find()

res.json(products)

}catch(err){
res.status(500).json(err)
}

}



// DELETE PRODUCT
exports.deleteProduct = async(req,res)=>{

try{

await Product3.findByIdAndDelete(req.params.id)

res.json({message:"Training Tool Deleted Successfully"})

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
toolType:req.body.toolType,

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

await Product3.findByIdAndUpdate(req.params.id,updateData)

res.json({message:"Training Tool Updated Successfully"})

}catch(err){
res.status(500).json(err)
}

}