const asyncWrapper = require('../middlewares/asyncWrapper')
const httpStatusText = require('../utils/httpStatusText')
const AppError = require("../utils/appError")
const Product = require('../models/products_model')
const Categorie = require('../models/categories_model')


const addProduct = asyncWrapper(async (req , res , next)=>{

  const {categorie} = req.body
  const categoryDoc = await Categorie.findOne({ name: categorie })
  const exist = await Product.findOne({ title: req.body.title });

  if (!categoryDoc) {
    const error = new AppError('this categorie not found' , httpStatusText.FAIL , 400)
    return next(error)
  }

  if (exist) {
    const error = new AppError('Product with same title already exists', httpStatusText.FAIL, 400)
    return next(error);
}

  if (req.file) {
    req.body.avatar = req.file.filename;
  }

  req.body.categorie = categoryDoc._id;
  const newProduct = new Product(req.body)
  await newProduct.save()
  const populatedProduct = await Product.findById(newProduct._id).populate('categorie');


  res.status(201).json({status:httpStatusText.SUCCESS ,  data:{product :populatedProduct }})
})


const getSingleProduct = asyncWrapper(async (req, res, next) => {
  const { id } = req.params;
  const baseUrl = process.env.BASE_URL

  const product = await Product.findById(id).populate('categorie');

  if (!product) {
    return next(new AppError('Product not found', httpStatusText.FAIL, 404));
  }
  product.avatar = `${baseUrl}/uploads/products/${product.avatar}`

  res.json({ status: httpStatusText.SUCCESS, data: { product } });
});


// const getAllProduct = asyncWrapper( async(req , res , next)=>{
//   const baseUrl = process.env.BASE_URL
//   const products = await Product.find().populate('categorie')

//   const productsWithImage = products.map(product => ({
//       ...product.toObject(),
//       avatar: `${baseUrl}/uploads/products/${product.avatar}` 
//     }));

 

//   res.json({status:httpStatusText.SUCCESS ,  count: products.length, data: productsWithImage})
// })



const getAllProduct = asyncWrapper( async(req , res , next)=>{
  const baseUrl = process.env.BASE_URL
  const products = await Product.find().populate('categorie')

  for (const product of products) {
    product.avatar = `${baseUrl}/uploads/products/${product.avatar}`
  }
  res.json({status:httpStatusText.SUCCESS ,  count: products.length, data: products})
})




const updateProduct = asyncWrapper( async(req , res , next)=>{
  const id = req.params.id
  const updatedProduct = await Product.updateOne({_id:id} , {$set:{...req.body}})
  if (!updatedProduct) {
    return next(new AppError('Product not found', httpStatusText.FAIL, 404));
  }
  res.json({status:httpStatusText.SUCCESS ,  data: {updatedProduct}})
})



const deleteProduct = asyncWrapper(async (req, res, next) => {
  const id = req.params.id
  const deleted = await Product.findByIdAndDelete(id);

  if (!deleted) {
    return next(new AppError('Product not found', httpStatusText.FAIL, 404));
  }

  res.json({ status: httpStatusText.SUCCESS, message: "Product deleted successfully" });
});




const getProductsByCategories = asyncWrapper(async (req , res) => {
  const { categorie } = req.params;
  const category = await Categorie.findOne({ name: categorie });
  if (!category) {
    return res.status(404).json({ message: "Category not found" });
  }

  const products = await Product.find({ categorie: category._id }).populate("categorie");
    for (const product of products) {
      const baseUrl = process.env.BASE_URL
      product.avatar = `${baseUrl}/uploads/products/${product.avatar}`
    }
    res.status(200).json({ products });
});



module.exports={
  addProduct,
  getAllProduct,
  updateProduct,
  deleteProduct,
  getSingleProduct,
  getProductsByCategories
}