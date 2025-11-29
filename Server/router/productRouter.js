
const express = require("express")
const productController = require('../controller/produtCntroller')
const router = express.Router()
const multer = require("multer")
const AppError = require("../utils/appError")
const httpStatusText = require('../utils/httpStatusText')

const diskStorage = multer.diskStorage({
  destination:function(req , file , cb ){
    cb(null , "uploads/products")
  },
  filename:function (req , file , cb) {
    const ext = file.mimetype.split("/")[1]
    const fileName = `product-${Date.now()}.${ext}`;
    cb(null, fileName);
  }

})

const fileFilter = function(req , file , cb){
  const imageType = file.mimetype.split("/")[0]
  if (imageType === 'image') {
    return cb(null , true)
  }
  else{
    return cb(new AppError("file must be an image" , httpStatusText.FAIL , 400 ) , false)
  } 
}

const upload = multer({
  storage: diskStorage ,
  fileFilter:fileFilter
  })


router.route('/')
  .post( upload.single('avatar')  , productController.addProduct)
  .get(productController.getAllProduct)



  router.route('/:id')
  .get(productController.getSingleProduct)  
  .patch(productController.updateProduct )
  .delete(productController.deleteProduct )

  router.route('/category/:categorie')
  .get(productController.getProductsByCategories)  


module.exports = router;
