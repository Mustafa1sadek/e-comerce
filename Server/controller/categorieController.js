const asyncWrapper = require('../middlewares/asyncWrapper')
const httpStatusText = require('../utils/httpStatusText')
const AppError = require("../utils/appError")
const Categorie = require('../models/categories_model')



const addCategorie = asyncWrapper(async (req , res , next)=>{

  const newCategorie = new Categorie(req.body)
  await newCategorie.save()
  res.status(201).json({status:httpStatusText.SUCCESS , data:{Categories :newCategorie}})
})

const getAllCategories = asyncWrapper( async(req , res , next)=>{
  const categories = await Categorie.find()
    res.json({status:httpStatusText.SUCCESS , data: {categories}})
})


module.exports={
  getAllCategories,
  addCategorie
}