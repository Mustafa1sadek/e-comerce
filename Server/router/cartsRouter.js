
const express = require("express")
const cartController = require('../controller/cartsController')
const router = express.Router()



router.route('/')
  .post(cartController.addCarts)
  .get(cartController.getAllCarts)



// router.route('/:id')
// .get( )



module.exports = router;
