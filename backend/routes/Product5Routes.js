const express = require("express")
const router = express.Router()

const product5Controller = require("../controllers/Product5Controller")

const multer = require("multer")

const storage = multer.diskStorage({

destination:function(req,file,cb){

cb(null,"productuploads")

},

filename:function(req,file,cb){

cb(null,Date.now()+"-"+file.originalname)

}

})

const upload = multer({storage:storage})


// ADD

router.post("/add",upload.single("image"),product5Controller.addProduct)


// GET ALL

router.get("/all",product5Controller.getAllProducts)


// DELETE

router.delete("/delete/:id",product5Controller.deleteProduct)


// UPDATE

router.put("/update/:id",upload.single("image"),product5Controller.updateProduct)


module.exports = router