
const express = require("express")
const categorieController = require('../controller/categorieController')
const router = express.Router()



router.route('/')
  .post(categorieController.addCategorie)
  .get(categorieController.getAllCategories)



// router.route('/:id')
// .get( )



module.exports = router;
