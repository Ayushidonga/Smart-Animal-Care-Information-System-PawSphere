const express = require("express")
const router = express.Router()

const product7Controller = require("../controllers/Product7Controller")
const multer = require("multer")



// IMAGE STORAGE

const storage = multer.diskStorage({

destination:(req,file,cb)=>{
cb(null,"productuploads")
},

filename:(req,file,cb)=>{
cb(null,Date.now()+"_"+file.originalname)
}

})

const upload = multer({storage})



// ROUTES

router.post("/add",upload.single("image"),product7Controller.addProduct)

router.get("/all",product7Controller.getAllProducts)

router.put("/update/:id",upload.single("image"),product7Controller.updateProduct)

router.delete("/delete/:id",product7Controller.deleteProduct)



module.exports = router