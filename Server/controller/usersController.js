const httpStatusText = require('../utils/httpStatusText')
const appError = require("../utils/appError")
const User = require('../models/users_model')
const asyncWrapper = require('../middlewares/asyncWrapper')
const bcrypt = require('bcrypt')
const generatejwt = require('../utils/generateJWT')
const verifyToken = require('../middlewares/verifyToken')
const jwt = require('jsonwebtoken')


const getAllUsers = asyncWrapper(async (req, res)=>{
  const users = await User.find({},{"__v":0 })
  res.json({status:httpStatusText.SUCCESS , data: {users}})  
})


const register = asyncWrapper(async (req, res , next)=>{
  const { fullName , email , password , confirmPassword , role } = req.body
  const oldUser = await User.findOne({ email:email });

  if (oldUser) {
    const error = new appError("user already exists" ,httpStatusText.FAIL, 400 )
    return next(error)
  }

  if(password === confirmPassword){
    const hashedPassword = await bcrypt.hash(password , 10)

    const newUser = new User({
    fullName,
    email,
    password:hashedPassword,
  })
  const refreshToken = generatejwt.generateRefreshToken({ fullName:fullName , email:newUser.email , id:newUser._id , role:newUser.role})
  const token  = generatejwt.generateAccessToken({ fullName:fullName , email:newUser.email , id:newUser._id , role:newUser.role})
  res.cookie('refreshToken' , refreshToken , {
    httpOnly: true,       
    secure: false,
    sameSite: 'Lax',
    maxAge: 200 * 24 * 60 * 60 * 1000
  })
  newUser.refreshToken = refreshToken
  await newUser.save()
  res.status(201).json({status:httpStatusText.SUCCESS , data:{token:token }})

  }

  else{
    const error = new appError("Passwords do not match" ,httpStatusText.FAIL , 400 )
    return next(error)
  }



})



const login = asyncWrapper(async (req , res ,next )=>{
  const {email , password} = req.body
    if(!email || !password){   
    const error = new appError("email and password are required",httpStatusText.FAIL ,400  )
    return next(error)
  }
  const user = await User.findOne({email}) 
  if (!user) {
    const err = new appError("user not found"  , httpStatusText.FAIL , 404 )
    return next(err)
  }

  const matchedPassword = await bcrypt.compare(password , user.password)

  if (matchedPassword && user){
    const token = generatejwt.generateAccessToken({ fullName:user.fullName , email:user.email , id:user._id , role:user.role})
    const refreshToken = generatejwt.generateRefreshToken({ fullName:user.fullName , email:user.email , id:user._id , role:user.role})
    res.status(201).json({status:httpStatusText.SUCCESS , data:{token:token , refreshToken:refreshToken}})

  }
  else{
    const error = new appError("password is wrong" ,httpStatusText.ERROR ,  500 )
    return next(error)
  }



})



const getUser = asyncWrapper(async (req , res ,next )=>{
    const auth = req.headers['Authorization'] || req.headers['authorization'];
  
  if (!auth) {
    const error = new appError("Token not provided",  httpStatusText.FAIL , 401)
    return next(error)
  }

  try{
      const token = auth.split(" ")[1];
        const currentUser =  jwt.verify(token , process.env.JWT_ACCESS_KEY)
      res.status(200).json({status:httpStatusText.SUCCESS , data:{currentUser}})

  }

  catch(err){
      return next(new appError("Invalid or expired token", httpStatusText.FAIL, 401));

  }


  
})

const refreshAccessToken  =asyncWrapper(async(req , res, next)=>{

  const refreshToken  = req.cookies.refreshToken

  if (!refreshToken) {
    const error = new appError("Refresh token not found", httpStatusText.FAIL, 401);
    return next(error);
  }

  try {
    const user = jwt.verify(refreshToken , process.env.JWT_REFRESH_KEY )
    const newAccessToken = generatejwt.generateAccessToken({
      fullName:user.fullName,
      email:user.email,
      id:user._id,
      role:user.role
    })

    res.status(200).json({status:httpStatusText.SUCCESS , data:{token: newAccessToken}})

  } catch (error) {
      return next(new appError("Invalid or expired refresh token", httpStatusText.FAIL, 401));

  }





}) 


module.exports ={
    getAllUsers,
    register,
    login,
    getUser,
    refreshAccessToken
}

/*

  1-  const oldUser = await User.findOne({ email:email });

ليه بنعمل جي كدا findOne({ email:email })   مش كدا User.findOne(email)    


            =========================================




*/



