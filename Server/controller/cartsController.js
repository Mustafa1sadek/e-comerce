const asyncWrapper = require('../middlewares/asyncWrapper')
const httpStatusText = require('../utils/httpStatusText')
const AppError = require("../utils/appError")
const Carts = require('../models/carts_model')




const addCarts = asyncWrapper(async (req , res , next)=>{

  const newCart = new Carts(req.body)
  await newCart.save()
  res.status(201).json({status:httpStatusText.SUCCESS , data:{carts :newCart}})
})



const getAllCarts = asyncWrapper(async (req , res , next)=>{
  const carts = Carts.find()
  res.status(200).json({status:httpStatusText.SUCCESS , data:{carts :carts}})
})

  const getCartOfUser = asyncWrapper(async (req , res , next)=>{
  const carts = Carts.find()
  res.status(200).json({status:httpStatusText.SUCCESS , data:{carts :carts}})
})


module.exports ={
  addCarts,
  getAllCarts,
  getCartOfUser
}